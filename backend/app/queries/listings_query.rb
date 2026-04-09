class ListingsQuery
  DAYS_ON_MARKET_SQL = <<~SQL
    ROUND(
      EXTRACT(EPOCH FROM (
        COALESCE(rental_listings.unpublished_at, NOW()) - rental_listings.published_at
      )) / 86400
    )
  SQL
    .squish

  class InvalidFilterError < StandardError; end

  ALLOWED_NUMERIC_FIELDS = %w[beds baths sqft rent_amount].freeze
  ALLOWED_OPS = %w[eq gte lte].freeze

  def initialize(params:, scope: RentalListing)
    @params = params
    @scope = scope
  end

  def call
    scope = base_scope
    scope = filter_by_days_on_market(scope)
    scope = filter_by_status(scope)
    scope = filter_by_location_query(scope)
    scope = filter_by_radius(scope)
    scope = filter_by_advanced_conditions(scope)
    scope.order(published_at: :desc)
  end

  private

  attr_reader :params, :scope

  def base_scope
    scope
      .joins(:rental_property)
      .select(
        "rental_listings.*",
        "#{DAYS_ON_MARKET_SQL} AS days_on_market",
        "rental_properties.baths",
        "rental_properties.beds",
        "rental_properties.full_address",
        "rental_properties.rent_amount",
        "rental_properties.sqft"
      )
  end

  def filter_by_days_on_market(scope)
    range = days_on_market_range
    return scope if range.nil?

    if range.end.nil?
      scope.where("#{DAYS_ON_MARKET_SQL} >= ?", range.begin)
    else
      scope.where("#{DAYS_ON_MARKET_SQL} BETWEEN ? AND ?", range.begin, range.end)
    end
  end

  def days_on_market_range
    case params[:days_on_market]
    when "0-15"
      0..15
    when "16-30"
      16..30
    when "31-45"
      31..45
    when "45+"
      45..
    end
  end

  def filter_by_status(scope)
    case params[:status]
    when "active"
      scope.where(unpublished_at: nil)
    when "inactive"
      scope.where.not(unpublished_at: nil)
    else
      scope
    end
  end

  def filter_by_location_query(scope)
    q = params[:location_query].to_s.strip
    return scope if q.blank?

    scope.where("rental_properties.full_address ILIKE ?", "%#{ActiveRecord::Base.sanitize_sql_like(q)}%")
  end

  def filter_by_radius(scope)
    lat = cast_float_param(params[:center_lat])
    lng = cast_float_param(params[:center_lng])
    miles = cast_float_param(params[:radius_miles])
    return scope if lat.nil? || lng.nil? || miles.nil?

    if miles <= 0
      raise InvalidFilterError, "radius_miles must be greater than 0"
    end

    # Bounding box prefilter to reduce rows before applying Haversine.
    # 1 degree latitude ~ 69 miles. Longitude varies by latitude.
    lat_delta = miles / 69.0
    lng_delta = miles / (69.0 * Math.cos(lat * Math::PI / 180.0)).abs

    boxed = scope.where(
      "rental_properties.latitude BETWEEN ? AND ? AND rental_properties.longitude BETWEEN ? AND ?",
      lat - lat_delta,
      lat + lat_delta,
      lng - lng_delta,
      lng + lng_delta
    )

    # Haversine distance (miles).
    # Uses SQL parameters to avoid injection.
    haversine_sql = <<~SQL.squish
      (
        3959.0 * 2 * ASIN(
          SQRT(
            POWER(SIN(RADIANS((rental_properties.latitude - :lat) / 2)), 2) +
            COS(RADIANS(:lat)) * COS(RADIANS(rental_properties.latitude)) *
            POWER(SIN(RADIANS((rental_properties.longitude - :lng) / 2)), 2)
          )
        )
      )
    SQL

    boxed.where("#{haversine_sql} <= :miles", lat:, lng:, miles:)
  end

  def filter_by_advanced_conditions(scope)
    filters = params[:filters]
    return scope if filters.blank?

    normalized =
      if filters.is_a?(Array)
        filters
      elsif filters.respond_to?(:to_unsafe_h)
        # Rails parses `filters[0][field]=...` style params as a hash with numeric keys.
        filters.to_unsafe_h.sort_by { |k, _| k.to_i }.map { |(_, v)| v }
      elsif filters.is_a?(Hash)
        filters.sort_by { |k, _| k.to_i }.map { |(_, v)| v }
      else
        raise InvalidFilterError, "filters must be an array"
      end

    normalized.reduce(scope) do |sc, raw|
      unless raw.respond_to?(:[])
        raise InvalidFilterError, "filters must be objects"
      end

      field = raw[:field].to_s
      op = raw[:op].to_s
      value_raw = raw[:value]

      unless ALLOWED_NUMERIC_FIELDS.include?(field)
        raise InvalidFilterError, "Invalid filter field: #{field}"
      end
      unless ALLOWED_OPS.include?(op)
        raise InvalidFilterError, "Invalid filter op: #{op}"
      end

      numeric_value = cast_numeric_field_value(field:, value_raw:)
      if numeric_value.nil?
        raise InvalidFilterError, "Invalid filter value for #{field}"
      end

      column = "rental_properties.#{field}"
      case op
      when "eq"
        sc.where("#{column} = ?", numeric_value)
      when "gte"
        sc.where("#{column} >= ?", numeric_value)
      when "lte"
        sc.where("#{column} <= ?", numeric_value)
      else
        sc
      end
    end
  end

  def cast_float_param(value)
    return nil if value.nil?
    str = value.to_s.strip
    return nil if str.blank?

    Float(str)
  rescue ArgumentError, TypeError
    raise InvalidFilterError, "Invalid numeric param"
  end

  def cast_numeric_field_value(field:, value_raw:)
    str = value_raw.to_s.strip
    return nil if str.blank?

    case field
    when "beds", "sqft"
      Integer(str, 10)
    when "baths", "rent_amount"
      BigDecimal(str)
    end
  rescue ArgumentError
    nil
  end
end
