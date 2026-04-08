require "rails_helper"

RSpec.describe "Listing Tours", type: :request do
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
    create(:rental_listing_tour, rental_listing: listing)
  end

  describe "GET /listings/:listing_id/tours" do
    it "returns 401 when unauthenticated" do
      get("/api/v1/listings/#{listing.id}/tours")
      expect(response).to(have_http_status(:unauthorized))
    end

    it "returns 403 for default users" do
      user = create(:user)
      sign_in(user)

      get("/api/v1/listings/#{listing.id}/tours")
      expect(response).to(have_http_status(:forbidden))
    end

    it "returns paginated tours for admins" do
      admin = create(:user, :admin)
      sign_in(admin)

      get("/api/v1/listings/#{listing.id}/tours")
      expect(response).to(have_http_status(:ok))

      body = JSON.parse(response.body)
      expect(body["data"].length).to(eq(1))
      expect(body["data"][0]).to(include("email", "rating", "tour_at", "hidden_at"))
      expect(body["pagy"]).to(include("count" => 1, "page" => 1, "pages" => 1))
    end

    it "returns tours for own listing" do
      owner_user = create(:user, owner_id: owner.id)
      sign_in(owner_user)

      get("/api/v1/listings/#{listing.id}/tours")
      expect(response).to(have_http_status(:ok))

      body = JSON.parse(response.body)
      expect(body["data"].length).to(eq(1))
    end

    it "returns 404 when owner accesses another owner's listing tours" do
      owner_user = create(:user, owner_id: owner.id)
      sign_in(owner_user)

      get("/api/v1/listings/#{other_listing.id}/tours")
      expect(response).to(have_http_status(:not_found))
    end
  end

  describe "PATCH /listings/:listing_id/tours/:id" do
    it "can hide and unhide a tour for admins" do
      admin = create(:user, :admin)
      sign_in(admin)

      tour = listing.rental_listing_tours.first

      patch("/api/v1/listings/#{listing.id}/tours/#{tour.id}", params: {hidden: true})
      expect(response).to(have_http_status(:ok))
      expect(JSON.parse(response.body)["hidden_at"]).not_to(be_nil)

      patch("/api/v1/listings/#{listing.id}/tours/#{tour.id}", params: {hidden: false})
      expect(response).to(have_http_status(:ok))
      expect(JSON.parse(response.body)["hidden_at"]).to(be_nil)
    end
  end
end
