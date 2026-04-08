FactoryBot.define do
  factory(:rental_property_plan) do
    owner_id { association(:owner).id }
    plan_name { Plan.find_or_create_by!(name: "diy") { |p| p.percentage = 5.0 }.name }
    property_identifier { association(:rental_property).identifier }
  end
end
