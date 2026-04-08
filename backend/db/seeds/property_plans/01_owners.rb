json_path = Rails.root.join("db/fixtures/property_plans/owners.json")
data = JSON.parse(File.read(json_path))

owners = data.map do |entry|
  Owner.new(
    address_1: entry["address_1"],
    city: entry["city"],
    email: entry["email"],
    phone: entry["phone"],
    state: entry["state"],
    unit: entry["unit"],
    zip_code: entry["zip_code"]
  )
end

Owner.import(
  owners,
  on_duplicate_key_update: {
    conflict_target: [:email],
    columns: %i[address_1 city phone state unit updated_at zip_code]
  }
)

Rails.logger.info("Seeded #{Owner.count} owners (property_plans)")
