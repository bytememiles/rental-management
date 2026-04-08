class RentalInquiry < ApplicationRecord
  LEASE_LENGTHS = ["1-3mo", "3-6mo", "6mo-1yr", "1yr+"].freeze
end
