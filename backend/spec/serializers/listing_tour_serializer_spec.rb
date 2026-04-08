require "rails_helper"

RSpec.describe ListingTourSerializer do
  let(:tour) {
    instance_double(
      RentalListingTour,
      email: "visitor@example.com",
      hidden_at: nil,
      id: 42,
      rating: 4,
      tour_at: Time.zone.parse("2026-03-15 10:00:00")
    )
  }

  describe "#as_json" do
    it "returns the expected fields" do
      result = described_class.new(tour:).as_json

      expect(result).to(
        eq(
          {
            email: "visitor@example.com",
            hidden_at: nil,
            id: 42,
            rating: 4,
            tour_at: Time.zone.parse("2026-03-15 10:00:00")
          }
        )
      )
    end
  end

  describe ".serialize_collection" do
    it "serializes each tour" do
      result = described_class.serialize_collection(tours: [tour, tour])

      expect(result.length).to(eq(2))
      expect(result.first).to(include(email: "visitor@example.com"))
    end
  end
end
