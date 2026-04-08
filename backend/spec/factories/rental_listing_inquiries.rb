FactoryBot.define do
  factory(:rental_listing_inquiry) do
    rental_inquiry
    rental_listing

    desired_move_in { 30.days.from_now.to_date }
    email { rental_inquiry.email }
    has_cats { false }
    has_dogs { false }
    inquiry_at { rental_inquiry.inquiry_at }
    lease_length { "12_months" }
    message { "I am interested in this listing." }
    property_identifier { rental_listing.identifier }
    source { rental_inquiry.source }
  end
end
