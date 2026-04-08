class RentalListing < ApplicationRecord
  belongs_to :rental_property, foreign_key: :identifier, primary_key: :identifier, inverse_of: :rental_listings
  has_many :rental_listing_applications, dependent: :destroy
  has_many :rental_leases, through: :rental_listing_applications
  has_many :rental_listing_inquiries, dependent: :destroy
  has_many :rental_listing_tours, dependent: :destroy

  scope :active, -> { where(unpublished_at: nil) }
  scope :inactive, -> { where.not(unpublished_at: nil) }
end
