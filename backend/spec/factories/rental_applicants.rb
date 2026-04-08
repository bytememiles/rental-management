FactoryBot.define do
  factory(:rental_applicant) do
    sequence(:email) { |n| "applicant_#{n}@renters.example.com" }
    applicant_score { 70 }
    application_identifier { create(:rental_application).application_identifier }
    first_name { "Jane" }
    last_name { "Doe" }
    phone { "+12065550000" }
    submitted_at { Time.zone.now }
  end
end
