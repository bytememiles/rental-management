json_path = Rails.root.join("db/fixtures/listing_inquiries/rental_inquiries.json")
data = JSON.parse(File.read(json_path))

inquiries = data.map do |entry|
  RentalInquiry.new(
    desired_move_in: entry["desired_move_in"],
    email: entry["email"],
    has_cats: entry["has_cats"],
    has_dogs: entry["has_dogs"],
    inquiry_at: entry["inquiry_at"],
    lease_length: entry["lease_length"],
    message: entry["message"],
    phone: entry["phone"],
    property_identifier: entry["property_identifier"],
    source: entry["source"]
  )
end

RentalInquiry.import(inquiries, on_duplicate_key_ignore: true)

Rails.logger.info("Seeded #{RentalInquiry.count} rental inquiries")
