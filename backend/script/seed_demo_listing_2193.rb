# frozen_string_literal: true

# Usage (from repo root):
#   bin/exec backend bundle exec rails runner script/seed_demo_listing_2193.rb
#
# Seeds a dedicated demo listing (rich lead funnel) for UI testing.
#
# Why id 2193?
# - We pick a fixed primary key so you can bookmark /listings/2193 and re-run this
#   script idempotently. It is unrelated to "first search result" in the API.
# - The street address uses "2193" as a matching mnemonic only; it is not the same
#   thing as rental_properties.id (there is no numeric property id in the API).
#
# Why it often appears near the top of /listings:
# - ListingsQuery orders by published_at DESC (newest first). This listing is
#   given a recent published_at, so after db:seed it frequently sorts before older
#   fixture listings — coincidence of dates, not because id == 2193.
#
# If rental_listings.id 2193 already exists (e.g. from fixtures), this script
# attaches demo funnel data to that row instead of creating a new one — only run
# in development on a DB where that is acceptable.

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

  RentalListingInquiry.where(rental_listing_id: listing.id).delete_all
  RentalListingTour.where(rental_listing_id: listing.id).delete_all
  RentalListingApplication.where(rental_listing_id: listing.id).delete_all

  app_identifiers = RentalApplication.where(property_identifier:).pluck(:application_identifier)
  RentalApplicant.where(application_identifier: app_identifiers).delete_all
  RentalLease.where(application_identifier: app_identifiers).delete_all
  RentalApplication.where(property_identifier:).delete_all

  RentalInquiry.where(property_identifier:).delete_all
  RentalTour.where(property_identifier:).delete_all

  pub = listing.published_at

  # --- Lead identities (varied emails for search: last name, domain, plus-address) ---
  avery = "avery.chen@icloud.com"
  marcus = "marcus.thompson@gmail.com"
  sarah = "sarah.kim.rentals@outlook.com"
  james = "james.rivera+aptsearch@gmail.com"
  emily = "emily.north@proton.me"
  priya = "priya.sharma@utexas.edu"

  # Avery: full funnel (2 inquiries, tour, application + lease) — “warmest” lead
  RentalInquiry.create!(
    property_identifier:,
    email: avery,
    phone: "(512) 924-3180",
    source: "zillow",
    inquiry_at: pub + 3.days + 2.hours,
    desired_move_in: (now + 30.days).to_date,
    lease_length: "1yr+",
    has_cats: true,
    has_dogs: false,
    message: "Hi! Is there parking included, and what are the pet policies?"
  )
  RentalInquiry.create!(
    property_identifier:,
    email: avery,
    phone: "(512) 924-3180",
    source: "apartments.com",
    inquiry_at: pub + 6.days + 4.hours,
    desired_move_in: (now + 45.days).to_date,
    lease_length: "1yr+",
    has_cats: true,
    has_dogs: false,
    message: "Following up — are tours available this weekend?"
  )
  RentalTour.create!(
    property_identifier:,
    email: avery,
    rating: 5,
    timezone: "America/Chicago",
    tour_at: pub + 10.days + 3.hours
  )
  app_avery = "RL-219304-APP-01"
  RentalApplication.create!(
    application_identifier: app_avery,
    property_identifier:,
    application_score: 86,
    submitted_at: pub + 15.days + 5.hours
  )
  RentalApplicant.create!(
    application_identifier: app_avery,
    email: avery,
    first_name: "Avery",
    last_name: "Chen",
    phone: "(512) 924-3180",
    applicant_score: 90,
    submitted_at: pub + 15.days + 5.hours
  )
  RentalLease.create!(
    application_identifier: app_avery,
    property_identifier:,
    rent_amount: listing.market_rent,
    security_deposit_amount: listing.market_rent,
    start_date: (now + 35.days).to_date,
    end_date: (now + 35.days + 365.days).to_date,
    status: "fully_signed"
  )

  # Marcus: inquiry + tour only (stuck before application)
  RentalInquiry.create!(
    property_identifier:,
    email: marcus,
    phone: "(737) 201-4456",
    source: "facebook",
    inquiry_at: pub + 8.days + 1.hour,
    desired_move_in: (now + 20.days).to_date,
    lease_length: "6mo-1yr",
    has_cats: false,
    has_dogs: true,
    message: "Is the backyard fenced? We have a medium-sized dog."
  )
  RentalTour.create!(
    property_identifier:,
    email: marcus,
    rating: 4,
    timezone: "America/Chicago",
    tour_at: pub + 12.days + 6.hours
  )

  # Sarah: inquiry only (early funnel — search “kim” or “outlook”)
  RentalInquiry.create!(
    property_identifier:,
    email: sarah,
    phone: "(512) 440-8821",
    source: "realtor.com",
    inquiry_at: pub + 5.days + 1.hour,
    desired_move_in: (now + 60.days).to_date,
    lease_length: "1yr+",
    has_cats: false,
    has_dogs: false,
    message: "Hi — is this still available? We’re relocating from Dallas in July."
  )

  # James: inquiry + tour, no application — search “rivera” or “aptsearch”
  RentalInquiry.create!(
    property_identifier:,
    email: james,
    phone: "(512) 778-0192",
    source: "craigslist",
    inquiry_at: pub + 7.days + 2.hours,
    desired_move_in: (now + 40.days).to_date,
    lease_length: "1yr+",
    has_cats: true,
    has_dogs: false,
    message: "Could we schedule a tour on a weekday evening?"
  )
  RentalTour.create!(
    property_identifier:,
    email: james,
    rating: 5,
    timezone: "America/Chicago",
    tour_at: pub + 11.days + 5.hours
  )

  # Emily: application only (skipped inquiry/tour in data — edge case for funnel display)
  app_emily = "RL-219304-APP-EMILY"
  RentalApplication.create!(
    application_identifier: app_emily,
    property_identifier:,
    application_score: 78,
    submitted_at: pub + 18.days + 2.hours
  )
  RentalApplicant.create!(
    application_identifier: app_emily,
    email: emily,
    first_name: "Emily",
    last_name: "North",
    phone: "(737) 555-0144",
    applicant_score: 80,
    submitted_at: pub + 18.days + 2.hours
  )

  # Priya: second full funnel (search “sharma” or “utexas”)
  RentalInquiry.create!(
    property_identifier:,
    email: priya,
    phone: "(512) 201-9933",
    source: "zillow",
    inquiry_at: pub + 9.days + 3.hours,
    desired_move_in: (now + 25.days).to_date,
    lease_length: "1yr+",
    has_cats: false,
    has_dogs: false,
    message: "Grad student — is student income OK with a guarantor?"
  )
  RentalTour.create!(
    property_identifier:,
    email: priya,
    rating: 5,
    timezone: "America/Chicago",
    tour_at: pub + 13.days + 2.hours
  )
  app_priya = "RL-219304-APP-02"
  RentalApplication.create!(
    application_identifier: app_priya,
    property_identifier:,
    application_score: 91,
    submitted_at: pub + 16.days + 4.hours
  )
  RentalApplicant.create!(
    application_identifier: app_priya,
    email: priya,
    first_name: "Priya",
    last_name: "Sharma",
    phone: "(512) 201-9933",
    applicant_score: 88,
    submitted_at: pub + 16.days + 4.hours
  )

  RefreshRentalListingRollups.run

  Rails.logger.info("Demo data ready for listing ##{listing_id} (identifier=#{property_identifier}).")
end
