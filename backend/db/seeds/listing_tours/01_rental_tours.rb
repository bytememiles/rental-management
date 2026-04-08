json_path = Rails.root.join("db/fixtures/listing_tours/rental_tours.json")
data = JSON.parse(File.read(json_path))

tours = data.map do |entry|
  RentalTour.new(
    email: entry["email"],
    property_identifier: entry["property_identifier"],
    rating: entry["rating"],
    timezone: entry["timezone"],
    tour_at: entry["tour_at"]
  )
end

RentalTour.import(tours, on_duplicate_key_ignore: true)

Rails.logger.info("Seeded #{RentalTour.count} rental tours")
