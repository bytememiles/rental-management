class ListingLeadsQuery
  def initialize(listing_id:, include_hidden:)
    @listing_id = Integer(listing_id)
    @include_hidden = include_hidden
  end

  def call
    RentalListingInquiry
      .from("(#{sql}) AS listing_leads")
      .select(
        "listing_leads.email",
        "listing_leads.stage",
        "listing_leads.last_activity_at",
        "listing_leads.latest_inquiry_at",
        "listing_leads.latest_tour_at",
        "listing_leads.latest_application_at",
        "listing_leads.inquiries_count",
        "listing_leads.tours_count",
        "listing_leads.applications_count"
      )
  end

  private

  attr_reader :listing_id, :include_hidden

  def sql
    where_hidden = include_hidden ? "" : "WHERE hidden_at IS NULL"

    <<~SQL.squish
      WITH activities AS (
        SELECT email, inquiry_at AS occurred_at, 'inquiry'::text AS activity_type, hidden_at
        FROM rental_listing_inquiries
        WHERE rental_listing_id = #{listing_id}
        UNION ALL
        SELECT email, tour_at AS occurred_at, 'tour'::text AS activity_type, hidden_at
        FROM rental_listing_tours
        WHERE rental_listing_id = #{listing_id}
        UNION ALL
        SELECT rental_applicants.email AS email,
               rental_listing_applications.submitted_at AS occurred_at,
               'application'::text AS activity_type,
               rental_listing_applications.hidden_at AS hidden_at
        FROM rental_listing_applications
        INNER JOIN rental_applicants
          ON rental_applicants.application_identifier = rental_listing_applications.application_identifier
        WHERE rental_listing_applications.rental_listing_id = #{listing_id}
      ),
      filtered AS (
        SELECT *
        FROM activities
        #{where_hidden}
      )
      SELECT
        email,
        CASE
          WHEN MAX(occurred_at) FILTER (WHERE activity_type = 'application') IS NOT NULL THEN 'application'
          WHEN MAX(occurred_at) FILTER (WHERE activity_type = 'tour') IS NOT NULL THEN 'tour'
          ELSE 'inquiry'
        END AS stage,
        MAX(occurred_at) AS last_activity_at,
        MAX(occurred_at) FILTER (WHERE activity_type = 'inquiry') AS latest_inquiry_at,
        MAX(occurred_at) FILTER (WHERE activity_type = 'tour') AS latest_tour_at,
        MAX(occurred_at) FILTER (WHERE activity_type = 'application') AS latest_application_at,
        COUNT(*) FILTER (WHERE activity_type = 'inquiry') AS inquiries_count,
        COUNT(*) FILTER (WHERE activity_type = 'tour') AS tours_count,
        COUNT(*) FILTER (WHERE activity_type = 'application') AS applications_count
      FROM filtered
      GROUP BY email
      ORDER BY last_activity_at DESC, email ASC
    SQL
  end
end

