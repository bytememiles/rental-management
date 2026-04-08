require "rails_helper"

RSpec.describe "Listing Inquiries", type: :request do
  let(:owner) { create(:owner) }
  let(:other_owner) { create(:owner) }
  let(:property) { create(:rental_property) }
  let(:other_property) { create(:rental_property) }
  let(:listing) { create(:rental_listing, rental_property: property, identifier: property.identifier) }
  let(:other_listing) {
    create(:rental_listing, rental_property: other_property, identifier: other_property.identifier)
  }

  before do
    create(:rental_property_plan, owner_id: owner.id, property_identifier: property.identifier)
    create(:rental_property_plan, owner_id: other_owner.id, property_identifier: other_property.identifier)
    create(:rental_listing_inquiry, rental_listing: listing)
  end

  describe "GET /listings/:listing_id/inquiries" do
    it "returns 401 when unauthenticated" do
      get("/api/v1/listings/#{listing.id}/inquiries")
      expect(response).to(have_http_status(:unauthorized))
    end

    it "returns 403 for default users" do
      user = create(:user)
      sign_in(user)

      get("/api/v1/listings/#{listing.id}/inquiries")
      expect(response).to(have_http_status(:forbidden))
    end

    it "returns paginated inquiries for admins" do
      admin = create(:user, :admin)
      sign_in(admin)

      get("/api/v1/listings/#{listing.id}/inquiries")
      expect(response).to(have_http_status(:ok))

      body = JSON.parse(response.body)
      expect(body["data"].length).to(eq(1))
      expect(body["data"][0]).to(include("email", "inquiry_at", "source", "hidden_at"))
      expect(body["pagy"]).to(include("count" => 1, "page" => 1, "pages" => 1))
    end

    it "returns inquiries for own listing" do
      owner_user = create(:user, owner_id: owner.id)
      sign_in(owner_user)

      get("/api/v1/listings/#{listing.id}/inquiries")
      expect(response).to(have_http_status(:ok))

      body = JSON.parse(response.body)
      expect(body["data"].length).to(eq(1))
    end

    it "returns 404 when owner accesses another owner's listing inquiries" do
      owner_user = create(:user, owner_id: owner.id)
      sign_in(owner_user)

      get("/api/v1/listings/#{other_listing.id}/inquiries")
      expect(response).to(have_http_status(:not_found))
    end
  end

  describe "PATCH /listings/:listing_id/inquiries/:id" do
    it "can hide and unhide an inquiry for admins" do
      admin = create(:user, :admin)
      sign_in(admin)

      inquiry = listing.rental_listing_inquiries.first

      patch("/api/v1/listings/#{listing.id}/inquiries/#{inquiry.id}", params: {hidden: true})
      expect(response).to(have_http_status(:ok))
      expect(JSON.parse(response.body)["hidden_at"]).not_to(be_nil)

      patch("/api/v1/listings/#{listing.id}/inquiries/#{inquiry.id}", params: {hidden: false})
      expect(response).to(have_http_status(:ok))
      expect(JSON.parse(response.body)["hidden_at"]).to(be_nil)
    end

    it "returns 422 if hidden param is missing" do
      admin = create(:user, :admin)
      sign_in(admin)

      inquiry = listing.rental_listing_inquiries.first
      patch("/api/v1/listings/#{listing.id}/inquiries/#{inquiry.id}")
      expect(response).to(have_http_status(:unprocessable_entity))
    end
  end
end
