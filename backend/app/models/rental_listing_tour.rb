class RentalListingTour < ApplicationRecord
  belongs_to :rental_listing
  belongs_to :rental_tour
end
