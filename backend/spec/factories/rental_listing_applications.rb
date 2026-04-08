FactoryBot.define do
  factory(:rental_listing_application) do
    rental_application
    rental_listing

    application_identifier { rental_application.application_identifier }
    application_score { rental_application.application_score }
    property_identifier { rental_listing.identifier }
    submitted_at { rental_application.submitted_at }
  end
end
