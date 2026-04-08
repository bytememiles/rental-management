json_path = Rails.root.join("db/fixtures/rental_listings.json")
data = JSON.parse(File.read(json_path))

listings = data.map do |entry|
  RentalListing.new(
    identifier: entry["identifier"],
    market_rent: entry["market_rent"],
    marketing_description: entry["marketing_description"],
    published_at: entry["published_at"],
    unpublished_at: entry["unpublished_at"]
  )
end

RentalListing.import(listings, on_duplicate_key_ignore: true)

Rails.logger.info("Seeded #{RentalListing.count} rental listings")
