# frozen_string_literal: true

# Usage (from repo root):
#   bin/exec backend bundle exec rails runner script/seed_demo_listing_2193.rb

raise "This script is intended for development only" unless Rails.env.development?

listing_id = 2193
now = Time.zone.now

ActiveRecord::Base.transaction do
  listing = RentalListing.find_by(id: listing_id)

  if listing.nil?
    property_identifier = "demo_listing_2193_property"

    property =
      RentalProperty.find_or_create_by!(identifier: property_identifier) do |p|
        p.full_address = "2193 Demo Ave, Austin, TX 78701"
        p.beds = 3
        p.baths = 2.5
        p.sqft = 1450
        p.rent_amount = BigDecimal("3250.00")
        p.latitude = BigDecimal("30.2672")
        p.longitude = BigDecimal("-97.7431")
      end

    listing =
      RentalListing.create!(
        id: listing_id,
        identifier: property.identifier,
        market_rent: property.rent_amount,
        marketing_description: "Modern 3BR in central Austin with lots of light, updated kitchen, and great walkability.",
        published_at: now - 35.days,
        unpublished_at: nil
      )
  end

  property_identifier = listing.identifier

  # Full reset for this listing/property so reruns stay idempotent and only one application remains.
  RentalListingInquiry.where(rental_listing_id: listing.id).delete_all
  RentalListingTour.where(rental_listing_id: listing.id).delete_all
  RentalListingApplication.where(rental_listing_id: listing.id).delete_all

  app_identifiers = RentalApplication.where(property_identifier:).pluck(:application_identifier)
  RentalApplicant.where(application_identifier: app_identifiers).delete_all
  RentalLease.where(application_identifier: app_identifiers).delete_all
  RentalApplication.where(property_identifier:).delete_all

  RentalInquiry.where(property_identifier:).delete_all
  RentalTour.where(property_identifier:).delete_all

  # Inquiries (2 from same lead, 1 from another)
  lead_a = "avery.chen@icloud.com"
  lead_b = "marcus.thompson@gmail.com"

  RentalInquiry.create!(
    property_identifier:,
    email: lead_a,
    phone: "(512) 924-3180",
    source: "zillow",
    inquiry_at: listing.published_at + 3.days + 2.hours,
    desired_move_in: (now + 30.days).to_date,
    lease_length: "1yr+",
    has_cats: true,
    has_dogs: false,
    message: "Hi! Is there parking included, and what are the pet policies?"
  )
  RentalInquiry.create!(
    property_identifier:,
    email: lead_a,
    phone: "(512) 924-3180",
    source: "apartments.com",
    inquiry_at: listing.published_at + 6.days + 4.hours,
    desired_move_in: (now + 45.days).to_date,
    lease_length: "1yr+",
    has_cats: true,
    has_dogs: false,
    message: "Following up — are tours available this weekend?"
  )
  RentalInquiry.create!(
    property_identifier:,
    email: lead_b,
    phone: "(737) 201-4456",
    source: "facebook",
    inquiry_at: listing.published_at + 8.days + 1.hour,
    desired_move_in: (now + 20.days).to_date,
    lease_length: "6mo-1yr",
    has_cats: false,
    has_dogs: true,
    message: "Is the backyard fenced? We have a medium-sized dog."
  )

  # Tours
  RentalTour.create!(
    property_identifier:,
    email: lead_a,
    rating: 5,
    timezone: "America/Chicago",
    tour_at: listing.published_at + 10.days + 3.hours
  )
  RentalTour.create!(
    property_identifier:,
    email: lead_b,
    rating: 4,
    timezone: "America/Chicago",
    tour_at: listing.published_at + 12.days + 6.hours
  )

  # Single completed application (primary applicant only) + lease
  app_id = "RL-219304-APP-01"
  RentalApplication.create!(
    application_identifier: app_id,
    property_identifier:,
    application_score: 86,
    submitted_at: listing.published_at + 15.days + 5.hours
  )
  RentalApplicant.create!(
    application_identifier: app_id,
    email: lead_a,
    first_name: "Avery",
    last_name: "Chen",
    phone: "(512) 924-3180",
    applicant_score: 90,
    submitted_at: listing.published_at + 15.days + 5.hours
  )
  RentalLease.create!(
    application_identifier: app_id,
    property_identifier:,
    rent_amount: listing.market_rent,
    security_deposit_amount: listing.market_rent,
    start_date: (now + 35.days).to_date,
    end_date: (now + 35.days + 365.days).to_date,
    status: "fully_signed"
  )

  RefreshRentalListingRollups.run

  Rails.logger.info("Demo data ready for listing ##{listing_id} (identifier=#{property_identifier}).")
end

