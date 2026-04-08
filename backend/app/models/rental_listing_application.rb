class RentalListingApplication < ApplicationRecord
  belongs_to :rental_application
  belongs_to :rental_lease, optional: true
  belongs_to :rental_listing
end
