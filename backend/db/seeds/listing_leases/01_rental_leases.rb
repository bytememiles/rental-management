json_path = Rails.root.join("db/fixtures/listing_leases/rental_leases.json")
data = JSON.parse(File.read(json_path))

leases = data.map do |entry|
  RentalLease.new(
    application_identifier: entry["application_identifier"],
    end_date: entry["end_date"],
    property_identifier: entry["property_identifier"],
    rent_amount: entry["rent_amount"],
    security_deposit_amount: entry["security_deposit_amount"],
    start_date: entry["start_date"],
    status: entry["status"]
  )
end

RentalLease.import(leases, on_duplicate_key_ignore: true)

Rails.logger.info("Seeded #{RentalLease.count} rental leases")
