FactoryBot.define do
  factory(:rental_property) do
    sequence(:full_address) { |n| "#{n} Main Street, New York, NY 10001" }
    sequence(:identifier) { |n| "#{n}_main_street_new_york_ny_10001" }

    baths { 1.5 }
    beds { 2 }
    latitude { 40.7484 }
    longitude { -73.9857 }
    rent_amount { 2500.00 }
    sqft { 850 }
  end
end
