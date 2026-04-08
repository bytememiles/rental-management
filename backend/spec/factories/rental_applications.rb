FactoryBot.define do
  factory(:rental_application) do
    sequence(:application_identifier) { |n| "app-#{n}" }
    application_score { 80 }
    property_identifier { create(:rental_property).identifier }
    submitted_at { Time.zone.now }
  end
end
