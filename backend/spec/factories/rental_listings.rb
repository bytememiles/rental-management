FactoryBot.define do
  factory(:rental_listing) do
    rental_property
    identifier { rental_property.identifier }
    market_rent { 2500.00 }
    marketing_description { "A nice place to live." }
    published_at { Time.zone.now }
  end
end
