class ListingApplicationSerializer
  def initialize(application:)
    @application = application
  end

  def self.serialize_collection(applications:)
    applications.map { |application| new(application:).as_json }
  end

  def as_json
    {
      application_identifier: application.application_identifier,
      application_score: application.application_score,
      emails: application.rental_application.rental_applicants.map(&:email).sort,
      hidden_at: application.hidden_at,
      id: application.id,
      submitted_at: application.submitted_at
    }
  end

  private

  attr_reader :application
end
