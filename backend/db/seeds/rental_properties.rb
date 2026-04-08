json_path = Rails.root.join("db/fixtures/rental_properties.json")
data = JSON.parse(File.read(json_path))

properties = data.map do |entry|
  RentalProperty.new(
    baths: entry["baths"],
    beds: entry["beds"],
    full_address: entry["full_address"],
    identifier: entry["identifier"],
    latitude: entry["latitude"],
    longitude: entry["longitude"],
    rent_amount: entry["rent_amount"],
    sqft: entry["sqft"]
  )
end

RentalProperty.import(
  properties,
  on_duplicate_key_update: {
    conflict_target: [:identifier],
    columns: %i[baths beds full_address latitude longitude rent_amount sqft updated_at]
  }
)

Rails.logger.info("Seeded #{RentalProperty.count} rental properties")
