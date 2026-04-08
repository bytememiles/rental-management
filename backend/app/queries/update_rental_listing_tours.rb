class UpdateRentalListingTours
  attr_reader :start_at

  def initialize(start_at: nil)
    @start_at = start_at
  end

  def self.run(start_at: nil)
    new(start_at:).run
  end

  def run
    ActiveRecord::Base.connection.execute(query)
  end

  private

  def conditions
    return "" if start_at.blank?

    "AND rt.created_at > '#{start_at.utc.iso8601}'"
  end

  def query
    <<~SQL
      WITH listing_windows AS (
        SELECT
          id,
          identifier AS property_identifier,
          published_at,
          LEAD(published_at) OVER (
            PARTITION BY identifier ORDER BY published_at
          ) AS next_published_at
        FROM rental_listings
      )

      INSERT INTO rental_listing_tours (
        created_at,
        email,
        property_identifier,
        rating,
        rental_listing_id,
        rental_tour_id,
        tour_at,
        updated_at
      )
      SELECT
        NOW(),
        rt.email,
        rt.property_identifier,
        rt.rating,
        lw.id,
        rt.id,
        rt.tour_at,
        NOW()
      FROM listing_windows lw
      JOIN rental_tours rt
        ON rt.property_identifier = lw.property_identifier
        AND rt.tour_at >= lw.published_at
        AND (lw.next_published_at IS NULL OR rt.tour_at < lw.next_published_at)
      WHERE 1=1 #{conditions}
      ON CONFLICT (rental_tour_id) DO UPDATE SET
        email = EXCLUDED.email,
        property_identifier = EXCLUDED.property_identifier,
        rating = EXCLUDED.rating,
        rental_listing_id = EXCLUDED.rental_listing_id,
        tour_at = EXCLUDED.tour_at,
        updated_at = NOW()
    SQL
      .squish
  end
end
