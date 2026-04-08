json_path = Rails.root.join("db/fixtures/listing_applications/rental_applications.json")
data = JSON.parse(File.read(json_path))

applications = data.map do |entry|
  RentalApplication.new(
    application_identifier: entry["application_identifier"],
    application_score: entry["application_score"],
    property_identifier: entry["property_identifier"],
    submitted_at: entry["submitted_at"]
  )
end

RentalApplication.import(
  applications,
  on_duplicate_key_update: {
    conflict_target: [:application_identifier],
    columns: %i[application_score property_identifier submitted_at updated_at]
  }
)

Rails.logger.info("Seeded #{RentalApplication.count} rental applications")
