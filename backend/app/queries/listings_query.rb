class ListingsQuery
  DAYS_ON_MARKET_SQL = <<~SQL
    ROUND(
      EXTRACT(EPOCH FROM (
        COALESCE(rental_listings.unpublished_at, NOW()) - rental_listings.published_at
      )) / 86400
    )
  SQL
    .squish

  def initialize(params:, scope: RentalListing)
    @params = params
    @scope = scope
  end

  def call
    scope = base_scope
    scope = filter_by_days_on_market(scope)
    scope = filter_by_status(scope)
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
end
