class RentalApplication < ApplicationRecord
  has_many :rental_applicants, foreign_key: :application_identifier, primary_key: :application_identifier
end
