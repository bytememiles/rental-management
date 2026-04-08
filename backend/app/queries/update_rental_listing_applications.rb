class UpdateRentalListingApplications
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

    "AND ra.created_at > '#{start_at.utc.iso8601}'"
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

      INSERT INTO rental_listing_applications (
        application_identifier,
        application_score,
        created_at,
        property_identifier,
        rental_application_id,
        rental_lease_id,
        rental_listing_id,
        submitted_at,
        updated_at
      )
      SELECT
        ra.application_identifier,
        ra.application_score,
        NOW(),
        ra.property_identifier,
        ra.id,
        rl.id,
        lw.id,
        ra.submitted_at,
        NOW()
      FROM listing_windows lw
      JOIN rental_applications ra
        ON ra.property_identifier = lw.property_identifier
        AND ra.submitted_at >= lw.published_at
        AND (lw.next_published_at IS NULL OR ra.submitted_at < lw.next_published_at)
      LEFT JOIN rental_leases rl
        ON rl.application_identifier = ra.application_identifier
      WHERE 1=1 #{conditions}
      ON CONFLICT (rental_application_id) DO UPDATE SET
        application_identifier = EXCLUDED.application_identifier,
        application_score = EXCLUDED.application_score,
        property_identifier = EXCLUDED.property_identifier,
        rental_lease_id = EXCLUDED.rental_lease_id,
        rental_listing_id = EXCLUDED.rental_listing_id,
        submitted_at = EXCLUDED.submitted_at,
        updated_at = NOW()
    SQL
      .squish
  end
end
