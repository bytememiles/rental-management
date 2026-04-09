require "rails_helper"

RSpec.describe "Listings", type: :request do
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
    listing
    other_listing
  end

  describe "GET /listings" do
    it "returns 401 when unauthenticated" do
      get("/api/v1/listings")
      expect(response).to(have_http_status(:unauthorized))
    end

    it "returns 403 for default users" do
      user = create(:user)
      sign_in(user)

      get("/api/v1/listings")
      expect(response).to(have_http_status(:forbidden))
    end

    it "returns all listings for admins with pagination metadata" do
      admin = create(:user, :admin)
      sign_in(admin)

      get("/api/v1/listings")
      expect(response).to(have_http_status(:ok))

      body = JSON.parse(response.body)
      expect(body["data"].length).to(eq(2))
      expect(body["pagy"]).to(include("count" => 2, "page" => 1, "pages" => 1))
    end

    it "returns only owned listings for owners" do
      owner_user = create(:user, owner_id: owner.id)
      sign_in(owner_user)

      get("/api/v1/listings")
      expect(response).to(have_http_status(:ok))

      body = JSON.parse(response.body)
      expect(body["data"].length).to(eq(1))
      expect(body["data"][0]["id"]).to(eq(listing.id))
    end

    it "respects filters" do
      admin = create(:user, :admin)
      sign_in(admin)

      listing.update!(unpublished_at: Time.current)

      get("/api/v1/listings", params: {status: "active"})
      body = JSON.parse(response.body)
      expect(body["data"].length).to(eq(1))
      expect(body["data"][0]["id"]).to(eq(other_listing.id))
    end

    it "supports numeric advanced filters (single and multiple)" do
      admin = create(:user, :admin)
      sign_in(admin)

      property.update!(beds: 2, baths: 1.5, sqft: 850, rent_amount: 2500.0)
      other_property.update!(beds: 4, baths: 3.0, sqft: 1600, rent_amount: 4200.0)

      get(
        "/api/v1/listings",
        params: {
          filters: [{field: "beds", op: "gte", value: "3"}]
        }
      )
      body = JSON.parse(response.body)
      expect(body["data"].map { |r| r["id"] }).to(eq([other_listing.id]))

      get(
        "/api/v1/listings",
        params: {
          filters: [
            {field: "beds", op: "gte", value: "3"},
            {field: "rent_amount", op: "lte", value: "4500"}
          ]
        }
      )
      body = JSON.parse(response.body)
      expect(body["data"].map { |r| r["id"] }).to(eq([other_listing.id]))
    end

    it "supports location_query against full_address" do
      admin = create(:user, :admin)
      sign_in(admin)

      property.update!(full_address: "10 Market St, Austin, TX 78701")
      other_property.update!(full_address: "99 Broadway, New York, NY 10001")

      get("/api/v1/listings", params: {location_query: "Austin, TX"})
      body = JSON.parse(response.body)
      expect(body["data"].length).to(eq(1))
      expect(body["data"][0]["id"]).to(eq(listing.id))
    end

    it "supports radius filtering by center + radius_miles" do
      admin = create(:user, :admin)
      sign_in(admin)

      # Near NYC-ish center
      property.update!(latitude: 40.7484, longitude: -73.9857)
      other_property.update!(latitude: 34.0522, longitude: -118.2437) # Los Angeles

      get(
        "/api/v1/listings",
        params: {center_lat: 40.7484, center_lng: -73.9857, radius_miles: 10}
      )
      body = JSON.parse(response.body)
      expect(body["data"].map { |r| r["id"] }).to(eq([listing.id]))
    end

    it "returns 422 for invalid advanced filters" do
      admin = create(:user, :admin)
      sign_in(admin)

      get(
        "/api/v1/listings",
        params: {filters: [{field: "nope", op: "gte", value: "1"}]}
      )
      expect(response).to(have_http_status(:unprocessable_entity))
      body = JSON.parse(response.body)
      expect(body["error"]).to(be_present)
    end
  end

  describe "GET /listings/:id" do
    it "returns 401 when unauthenticated" do
      get("/api/v1/listings/#{listing.id}")
      expect(response).to(have_http_status(:unauthorized))
    end

    it "returns 403 for default users" do
      user = create(:user)
      sign_in(user)

      get("/api/v1/listings/#{listing.id}")
      expect(response).to(have_http_status(:forbidden))
    end

    it "returns the listing for admins" do
      admin = create(:user, :admin)
      sign_in(admin)

      get("/api/v1/listings/#{listing.id}")
      expect(response).to(have_http_status(:ok))

      body = JSON.parse(response.body)
      expect(body["id"]).to(eq(listing.id))
    end

    it "returns own listing for owners" do
      owner_user = create(:user, owner_id: owner.id)
      sign_in(owner_user)

      get("/api/v1/listings/#{listing.id}")
      expect(response).to(have_http_status(:ok))

      body = JSON.parse(response.body)
      expect(body["id"]).to(eq(listing.id))
    end

    it "returns 404 when owner accesses another owner's listing" do
      owner_user = create(:user, owner_id: owner.id)
      sign_in(owner_user)

      get("/api/v1/listings/#{other_listing.id}")
      expect(response).to(have_http_status(:not_found))
    end

    it "includes lease_summary with zero counts when no leases exist" do
      admin = create(:user, :admin)
      sign_in(admin)

      get("/api/v1/listings/#{listing.id}")
      body = JSON.parse(response.body)

      expect(body["lease_summary"]).to(
        eq(
          "counts" => {
            "cancelled" => 0,
            "draft" => 0,
            "fully_signed" => 0,
            "owner_signed" => 0,
            "total" => 0
          },
          "fully_signed_lease" => nil
        )
      )
    end

    it "includes lease_summary with counts and fully_signed_lease dates" do
      admin = create(:user, :admin)
      sign_in(admin)

      app1 = create(:rental_listing_application, rental_listing: listing)
      app2 = create(:rental_listing_application, rental_listing: listing)
      app3 = create(:rental_listing_application, rental_listing: listing)

      lease1 = create(
        :rental_lease,
        application_identifier: app1.application_identifier,
        end_date: "2026-12-31",
        property_identifier: property.identifier,
        start_date: "2026-01-01",
        status: "fully_signed"
      )
      lease2 = create(
        :rental_lease,
        application_identifier: app2.application_identifier,
        property_identifier: property.identifier,
        status: "cancelled"
      )
      lease3 = create(
        :rental_lease,
        application_identifier: app3.application_identifier,
        property_identifier: property.identifier,
        status: "draft"
      )

      app1.update!(rental_lease: lease1)
      app2.update!(rental_lease: lease2)
      app3.update!(rental_lease: lease3)

      get("/api/v1/listings/#{listing.id}")
      body = JSON.parse(response.body)

      expect(body["lease_summary"]["counts"]).to(
        eq(
          "cancelled" => 1,
          "draft" => 1,
          "fully_signed" => 1,
          "owner_signed" => 0,
          "total" => 3
        )
      )
      expect(body["lease_summary"]["fully_signed_lease"]).to(
        eq(
          "end_date" => "2026-12-31",
          "start_date" => "2026-01-01"
        )
      )
    end
  end
end
