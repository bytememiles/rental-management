return unless Rails.env.development?

require "activerecord-import"

load(Rails.root.join("db/seeds/plans.rb"))
load(Rails.root.join("db/seeds/rental_properties.rb"))

Dir[Rails.root.join("db/seeds/property_plans/*.rb")].each { |f| load(f) }

load(Rails.root.join("db/seeds/rental_listings.rb"))

Dir[Rails.root.join("db/seeds/listing_applications/*.rb")].each { |f| load(f) }
Dir[Rails.root.join("db/seeds/listing_inquiries/*.rb")].each { |f| load(f) }
Dir[Rails.root.join("db/seeds/listing_leases/*.rb")].each { |f| load(f) }
Dir[Rails.root.join("db/seeds/listing_tours/*.rb")].each { |f| load(f) }

load(Rails.root.join("db/seeds/users.rb"))

RefreshRentalListingRollups.run

ActiveRecord::Base.connection.execute("ANALYZE")
