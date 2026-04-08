require "rails_helper"

RSpec.describe ListingApplicationSerializer do
  let(:applicant_a) { instance_double(RentalApplicant, email: "alice@example.com") }
  let(:applicant_b) { instance_double(RentalApplicant, email: "bob@example.com") }
  let(:rental_application) {
    instance_double(RentalApplication, rental_applicants: [applicant_b, applicant_a])
  }
  let(:application) {
    instance_double(
      RentalListingApplication,
      application_identifier: "APP-001",
      application_score: 720,
      hidden_at: nil,
      id: 99,
      rental_application:,
      submitted_at: Time.zone.parse("2026-03-20 09:00:00")
    )
  }

  describe "#as_json" do
    it "returns the expected fields with sorted emails" do
      result = described_class.new(application:).as_json

      expect(result).to(
        eq(
          {
            application_identifier: "APP-001",
            application_score: 720,
            emails: ["alice@example.com", "bob@example.com"],
            hidden_at: nil,
            id: 99,
            submitted_at: Time.zone.parse("2026-03-20 09:00:00")
          }
        )
      )
    end
  end

  describe ".serialize_collection" do
    it "serializes each application" do
      result = described_class.serialize_collection(applications: [application])

      expect(result.length).to(eq(1))
      expect(result.first).to(include(application_identifier: "APP-001"))
    end
  end
end
