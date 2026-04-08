require "rails_helper"

RSpec.describe "Listing Applications", type: :request do
  let(:owner) { create(:owner) }
  let(:other_owner) { create(:owner) }
  let(:property) { create(:rental_property) }
  let(:other_property) { create(:rental_property) }
  let(:listing) { create(:rental_listing, rental_property: property, identifier: property.identifier) }
  let(:other_listing) {
    create(:rental_listing, rental_property: other_property, identifier: other_property.identifier)
  }

  let(:listing_application) { create(:rental_listing_application, rental_listing: listing) }

  before do
    create(:rental_property_plan, owner_id: owner.id, property_identifier: property.identifier)
    create(:rental_property_plan, owner_id: other_owner.id, property_identifier: other_property.identifier)
    create(
      :rental_applicant,
      application_identifier: listing_application.application_identifier,
      email: "tenant@example.com"
    )
  end

  describe "GET /listings/:listing_id/applications" do
    it "returns 401 when unauthenticated" do
      get("/api/v1/listings/#{listing.id}/applications")
      expect(response).to(have_http_status(:unauthorized))
    end

    it "returns 403 for default users" do
      user = create(:user)
      sign_in(user)

      get("/api/v1/listings/#{listing.id}/applications")
      expect(response).to(have_http_status(:forbidden))
    end

    it "returns paginated applications for admins" do
      admin = create(:user, :admin)
      sign_in(admin)

      get("/api/v1/listings/#{listing.id}/applications")
      expect(response).to(have_http_status(:ok))

      body = JSON.parse(response.body)
      expect(body["data"].length).to(eq(1))
      expect(body["data"][0]).to(include("application_identifier", "application_score", "submitted_at", "hidden_at"))
      expect(body["data"][0]["emails"]).to(eq(["tenant@example.com"]))
      expect(body["pagy"]).to(include("count" => 1, "page" => 1, "pages" => 1))
    end

    it "returns applications for own listing" do
      owner_user = create(:user, owner_id: owner.id)
      sign_in(owner_user)

      get("/api/v1/listings/#{listing.id}/applications")
      expect(response).to(have_http_status(:ok))

      body = JSON.parse(response.body)
      expect(body["data"].length).to(eq(1))
    end

    it "returns 404 when owner accesses another owner's listing applications" do
      owner_user = create(:user, owner_id: owner.id)
      sign_in(owner_user)

      get("/api/v1/listings/#{other_listing.id}/applications")
      expect(response).to(have_http_status(:not_found))
    end
  end

  describe "PATCH /listings/:listing_id/applications/:id" do
    it "can hide and unhide an application for admins" do
      admin = create(:user, :admin)
      sign_in(admin)

      patch(
        "/api/v1/listings/#{listing.id}/applications/#{listing_application.id}",
        params: {hidden: true}
      )
      expect(response).to(have_http_status(:ok))
      expect(JSON.parse(response.body)["hidden_at"]).not_to(be_nil)

      patch(
        "/api/v1/listings/#{listing.id}/applications/#{listing_application.id}",
        params: {hidden: false}
      )
      expect(response).to(have_http_status(:ok))
      expect(JSON.parse(response.body)["hidden_at"]).to(be_nil)
    end
  end
end
