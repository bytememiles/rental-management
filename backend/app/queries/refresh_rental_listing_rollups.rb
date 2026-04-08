class RefreshRentalListingRollups
  attr_reader :start_at

  def initialize(start_at: nil)
    @start_at = start_at
  end

  def self.run(start_at: nil)
    new(start_at:).run
  end

  def run
    UpdateRentalListingApplications.run(start_at:)
    UpdateRentalListingInquiries.run(start_at:)
    UpdateRentalListingTours.run(start_at:)
  end
end
