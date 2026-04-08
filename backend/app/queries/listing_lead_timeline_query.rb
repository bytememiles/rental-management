class ListingLeadTimelineQuery
  def initialize(listing_id:, email:, include_hidden:)
    @listing_id = Integer(listing_id)
    @email = email
    @include_hidden = include_hidden
  end

  def call
    RentalListingInquiry
      .from("(#{sql}) AS lead_timeline_items")
      .select(
        "lead_timeline_items.activity_type",
        "lead_timeline_items.activity_id",
        "lead_timeline_items.occurred_at",
        "lead_timeline_items.hidden_at",
        "lead_timeline_items.message",
        "lead_timeline_items.source",
        "lead_timeline_items.desired_move_in",
        "lead_timeline_items.lease_length",
        "lead_timeline_items.rating",
        "lead_timeline_items.application_identifier",
        "lead_timeline_items.application_score",
        "lead_timeline_items.submitted_at"
      )
  end

  private

  attr_reader :listing_id, :email, :include_hidden

  def sql
    where_hidden = include_hidden ? "" : "AND hidden_at IS NULL"
    quoted_email = ActiveRecord::Base.connection.quote(email)

    <<~SQL.squish
      (
        SELECT
          'inquiry'::text AS activity_type,
          id AS activity_id,
          inquiry_at AS occurred_at,
          hidden_at,
          message,
          source,
          desired_move_in,
          lease_length,
          NULL::integer AS rating,
          NULL::citext AS application_identifier,
          NULL::integer AS application_score,
          NULL::timestamp AS submitted_at
        FROM rental_listing_inquiries
        WHERE rental_listing_id = #{listing_id}
          AND email = #{quoted_email}
          #{where_hidden}
        UNION ALL
        SELECT
          'tour'::text AS activity_type,
          id AS activity_id,
          tour_at AS occurred_at,
          hidden_at,
          NULL::text AS message,
          NULL::citext AS source,
          NULL::date AS desired_move_in,
          NULL::citext AS lease_length,
          rating,
          NULL::citext AS application_identifier,
          NULL::integer AS application_score,
          NULL::timestamp AS submitted_at
        FROM rental_listing_tours
        WHERE rental_listing_id = #{listing_id}
          AND email = #{quoted_email}
          #{where_hidden}
        UNION ALL
        SELECT
          'application'::text AS activity_type,
          rental_listing_applications.id AS activity_id,
          rental_listing_applications.submitted_at AS occurred_at,
          rental_listing_applications.hidden_at AS hidden_at,
          NULL::text AS message,
          NULL::citext AS source,
          NULL::date AS desired_move_in,
          NULL::citext AS lease_length,
          NULL::integer AS rating,
          rental_listing_applications.application_identifier AS application_identifier,
          rental_listing_applications.application_score AS application_score,
          rental_listing_applications.submitted_at AS submitted_at
        FROM rental_listing_applications
        INNER JOIN rental_applicants
          ON rental_applicants.application_identifier = rental_listing_applications.application_identifier
        WHERE rental_listing_applications.rental_listing_id = #{listing_id}
          AND rental_applicants.email = #{quoted_email}
          #{where_hidden}
      )
      ORDER BY occurred_at DESC
    SQL
  end
end

