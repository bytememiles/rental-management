FactoryBot.define do
  factory(:rental_tour) do
    sequence(:email) { |n| "tourer_#{n}@renters.example.com" }
    property_identifier { create(:rental_property).identifier }
    rating { 3 }
    timezone { "America/New_York" }
    tour_at { Time.zone.now }
  end
end
