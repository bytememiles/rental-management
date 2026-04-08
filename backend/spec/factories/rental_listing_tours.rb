FactoryBot.define do
  factory(:rental_listing_tour) do
    rental_listing
    rental_tour

    email { rental_tour.email }
    property_identifier { rental_listing.identifier }
    rating { rental_tour.rating }
    tour_at { rental_tour.tour_at }
  end
end
