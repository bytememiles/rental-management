class RentalListingInquiry < ApplicationRecord
  belongs_to :rental_inquiry
  belongs_to :rental_listing
end
