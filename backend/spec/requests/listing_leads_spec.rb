require "rails_helper"

RSpec.describe "Listing Leads", type: :request do
  let(:owner) { create(:owner) }
  let(:other_owner) { create(:owner) }
  let(:property) { create(:rental_property) }
  let(:other_property) { create(:rental_property) }
  let(:listing) { create(:rental_listing, rental_property: property, identifier: property.identifier) }
  let(:other_listing) { create(:rental_listing, rental_property: other_property, identifier: other_property.identifier) }

  let(:lead_email) { "lead@example.com" }

  before do
    create(:rental_property_plan, owner_id: owner.id, property_identifier: property.identifier)
    create(:rental_property_plan, owner_id: other_owner.id, property_identifier: other_property.identifier)

    create(:rental_listing_inquiry, rental_listing: listing, email: lead_email)
    create(:rental_listing_tour, rental_listing: listing, email: lead_email)

    listing_application = create(:rental_listing_application, rental_listing: listing)
    create(:rental_applicant, application_identifier: listing_application.application_identifier, email: lead_email)
  end

  describe "GET /listings/:listing_id/leads" do
    it "returns 401 when unauthenticated" do
      get("/api/v1/listings/#{listing.id}/leads")
      expect(response).to(have_http_status(:unauthorized))
    end

    it "returns 403 for default users" do
      user = create(:user)
      sign_in(user)

      get("/api/v1/listings/#{listing.id}/leads")
      expect(response).to(have_http_status(:forbidden))
    end

    it "returns leads grouped by email for admins" do
      admin = create(:user, :admin)
      sign_in(admin)

      get("/api/v1/listings/#{listing.id}/leads")
      expect(response).to(have_http_status(:ok))

      body = JSON.parse(response.body)
      expect(body["data"].length).to(eq(1))
      expect(body["data"][0]).to(include("email" => lead_email))
      expect(body["data"][0]).to(include("stage", "last_activity_at", "latest_inquiry_at", "latest_tour_at", "latest_application_at"))
      expect(body["data"][0]).to(include("inquiries_count", "tours_count", "applications_count"))
    end

    it "returns 404 when owner accesses another owner's listing leads" do
      owner_user = create(:user, owner_id: owner.id)
      sign_in(owner_user)

      get("/api/v1/listings/#{other_listing.id}/leads")
      expect(response).to(have_http_status(:not_found))
    end

    it "excludes hidden activity by default" do
      admin = create(:user, :admin)
      sign_in(admin)

      hidden_only_email = "hidden-only@example.com"
      hidden_inquiry = create(:rental_listing_inquiry, rental_listing: listing, email: hidden_only_email)
      hidden_inquiry.update!(hidden_at: Time.zone.parse("2026-04-01 10:00:00"))

      get("/api/v1/listings/#{listing.id}/leads")
      body = JSON.parse(response.body)

      emails = body["data"].map { |l| l["email"] }
      expect(emails).not_to(include(hidden_only_email))
    end

    it "includes hidden activity when include_hidden=true" do
      admin = create(:user, :admin)
      sign_in(admin)

      hidden_only_email = "hidden-only@example.com"
      hidden_inquiry = create(:rental_listing_inquiry, rental_listing: listing, email: hidden_only_email)
      hidden_inquiry.update!(hidden_at: Time.zone.parse("2026-04-01 10:00:00"))

      get("/api/v1/listings/#{listing.id}/leads", params: {include_hidden: true})
      body = JSON.parse(response.body)

      emails = body["data"].map { |l| l["email"] }
      expect(emails).to(include(hidden_only_email))
    end
  end

  describe "GET /listings/:listing_id/leads/:email" do
    it "returns a paginated unified timeline for the lead" do
      admin = create(:user, :admin)
      sign_in(admin)

      get("/api/v1/listings/#{listing.id}/leads/#{CGI.escape(lead_email)}")
      expect(response).to(have_http_status(:ok))

      body = JSON.parse(response.body)
      expect(body["data"]).not_to(be_empty)
      expect(body["data"][0]).to(include("activity_type", "activity_id", "occurred_at", "hidden_at"))
    end

    it "excludes hidden timeline items by default and includes them when include_hidden=true" do
      admin = create(:user, :admin)
      sign_in(admin)

      tour = listing.rental_listing_tours.find_by(email: lead_email)
      tour.update!(hidden_at: Time.zone.parse("2026-04-02 10:00:00"))

      get("/api/v1/listings/#{listing.id}/leads/#{CGI.escape(lead_email)}")
      body = JSON.parse(response.body)
      types = body["data"].map { |i| i["activity_type"] }
      expect(types).not_to(include("tour"))

      get("/api/v1/listings/#{listing.id}/leads/#{CGI.escape(lead_email)}", params: {include_hidden: true})
      body = JSON.parse(response.body)
      types = body["data"].map { |i| i["activity_type"] }
      expect(types).to(include("tour"))
    end
  end
end

