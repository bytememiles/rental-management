json_path = Rails.root.join("db/fixtures/property_plans/rental_property_plans.json")
data = JSON.parse(File.read(json_path))

owner_emails = data.map { |entry| entry["owner_email"] }.uniq
owner_id_by_email = Owner.where(email: owner_emails).pluck(:email, :id).to_h

plans = data.map do |entry|
  RentalPropertyPlan.new(
    owner_id: owner_id_by_email.fetch(entry["owner_email"]),
    plan_name: entry["plan_name"],
    property_identifier: entry["property_identifier"]
  )
end

RentalPropertyPlan.import(plans, on_duplicate_key_ignore: true)

Rails.logger.info("Seeded #{RentalPropertyPlan.count} rental property plans (property_plans)")
