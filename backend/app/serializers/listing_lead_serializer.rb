class ListingLeadSerializer
  FIELDS = %i[
    email
    stage
    last_activity_at
    latest_inquiry_at
    latest_tour_at
    latest_application_at
    inquiries_count
    tours_count
    applications_count
  ].freeze

  def initialize(lead:)
    @lead = lead
  end

  def self.serialize_collection(leads:)
    leads.map { |lead| new(lead:).as_json }
  end

  def as_json
    FIELDS.to_h { |field| [field, lead.public_send(field)] }
  end

  private

  attr_reader :lead
end

