class UpdateRentalListingInquiries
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

    "AND ri.created_at > '#{start_at.utc.iso8601}'"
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

      INSERT INTO rental_listing_inquiries (
        created_at,
        desired_move_in,
        email,
        has_cats,
        has_dogs,
        inquiry_at,
        lease_length,
        message,
        property_identifier,
        rental_inquiry_id,
        rental_listing_id,
        source,
        updated_at
      )
      SELECT
        NOW(),
        ri.desired_move_in,
        ri.email,
        ri.has_cats,
        ri.has_dogs,
        ri.inquiry_at,
        ri.lease_length,
        ri.message,
        ri.property_identifier,
        ri.id,
        lw.id,
        ri.source,
        NOW()
      FROM listing_windows lw
      JOIN rental_inquiries ri
        ON ri.property_identifier = lw.property_identifier
        AND ri.inquiry_at >= lw.published_at
        AND (lw.next_published_at IS NULL OR ri.inquiry_at < lw.next_published_at)
      WHERE 1=1 #{conditions}
      ON CONFLICT (rental_inquiry_id) DO UPDATE SET
        desired_move_in = EXCLUDED.desired_move_in,
        email = EXCLUDED.email,
        has_cats = EXCLUDED.has_cats,
        has_dogs = EXCLUDED.has_dogs,
        inquiry_at = EXCLUDED.inquiry_at,
        lease_length = EXCLUDED.lease_length,
        message = EXCLUDED.message,
        property_identifier = EXCLUDED.property_identifier,
        rental_listing_id = EXCLUDED.rental_listing_id,
        source = EXCLUDED.source,
        updated_at = NOW()
    SQL
      .squish
  end
end
