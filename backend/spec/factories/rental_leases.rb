FactoryBot.define do
  factory(:rental_lease) do
    application_identifier { create(:rental_application).application_identifier }
    property_identifier { create(:rental_property).identifier }
    end_date { 1.year.from_now.to_date }
    rent_amount { 2500.00 }
    security_deposit_amount { 2500.00 }
    start_date { Date.current }
    status { "fully_signed" }
  end
end
