require "rails_helper"

RSpec.describe ListingInquirySerializer do
  let(:inquiry) {
    instance_double(
      RentalListingInquiry,
      desired_move_in: Date.parse("2026-05-01"),
      email: "prospect@example.com",
      has_cats: false,
      has_dogs: true,
      hidden_at: nil,
      id: 7,
      inquiry_at: Time.zone.parse("2026-03-10 14:30:00"),
      lease_length: "6mo-1yr",
      message: "Interested in the unit",
      source: "zillow"
    )
  }

  describe "#as_json" do
    it "returns the expected fields" do
      result = described_class.new(inquiry:).as_json

      expect(result).to(
        eq(
          {
            desired_move_in: Date.parse("2026-05-01"),
            email: "prospect@example.com",
            has_cats: false,
            has_dogs: true,
            hidden_at: nil,
            id: 7,
            inquiry_at: Time.zone.parse("2026-03-10 14:30:00"),
            lease_length: "6mo-1yr",
            message: "Interested in the unit",
            source: "zillow"
          }
        )
      )
    end
  end

  describe ".serialize_collection" do
    it "serializes each inquiry" do
      result = described_class.serialize_collection(inquiries: [inquiry, inquiry])

      expect(result.length).to(eq(2))
      expect(result.first).to(include(email: "prospect@example.com"))
    end
  end
end
