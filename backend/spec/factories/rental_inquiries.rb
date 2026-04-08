FactoryBot.define do
  factory(:rental_inquiry) do
    sequence(:email) { |n| "inquirer_#{n}@renters.example.com" }
    inquiry_at { Time.zone.now }
    property_identifier { create(:rental_property).identifier }
    source { "zillow" }
  end
end
