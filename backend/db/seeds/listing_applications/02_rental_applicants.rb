json_path = Rails.root.join("db/fixtures/listing_applications/rental_applicants.json")
data = JSON.parse(File.read(json_path))

applicants = data.map do |entry|
  RentalApplicant.new(
    applicant_score: entry["applicant_score"],
    application_identifier: entry["application_identifier"],
    email: entry["email"],
    first_name: entry["first_name"],
    last_name: entry["last_name"],
    phone: entry["phone"],
    submitted_at: entry["submitted_at"]
  )
end

RentalApplicant.import(applicants, on_duplicate_key_ignore: true)

Rails.logger.info("Seeded #{RentalApplicant.count} rental applicants")
