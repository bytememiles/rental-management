class RentalProperty < ApplicationRecord
  has_many(
    :rental_listings,
    foreign_key: :identifier,
    primary_key: :identifier,
    dependent: :destroy,
    inverse_of: :rental_property
  )

  def self.generate_identifier(address)
    address
      .downcase
      .gsub(/[^a-z0-9\s-]/, "")
      .strip
      .gsub(/\s+/, "_")
      .gsub(/_+/, "_")
  end
end
