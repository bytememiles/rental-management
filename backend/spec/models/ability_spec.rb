require "rails_helper"

RSpec.describe Ability, type: :model do
  let(:owner) { create(:owner) }
  let(:property) { create(:rental_property) }
  let(:listing) { create(:rental_listing, rental_property: property, identifier: property.identifier) }

  before do
    create(:rental_property_plan, owner_id: owner.id, property_identifier: property.identifier)
    listing
  end

  describe "admin" do
    let(:ability) { Ability.new(create(:user, :admin)) }

    it "can manage all rental listings" do
      expect(ability.can?(:manage, RentalListing)).to(be(true))
    end

    it "can read nested resources" do
      expect(ability.can?(:read, RentalListingApplication)).to(be(true))
      expect(ability.can?(:read, RentalListingInquiry)).to(be(true))
      expect(ability.can?(:read, RentalListingTour)).to(be(true))
    end

    it "can update nested resources" do
      expect(ability.can?(:update, RentalListingApplication)).to(be(true))
      expect(ability.can?(:update, RentalListingInquiry)).to(be(true))
      expect(ability.can?(:update, RentalListingTour)).to(be(true))
    end
  end

  describe "owner" do
    let(:ability) { Ability.new(create(:user, owner_id: owner.id)) }

    it "can read own listings" do
      expect(ability.can?(:read, listing)).to(be(true))
    end

    it "cannot read other listings" do
      other_property = create(:rental_property)
      other_listing = create(:rental_listing, rental_property: other_property, identifier: other_property.identifier)
      expect(ability.can?(:read, other_listing)).to(be(false))
    end

    it "cannot manage listings" do
      expect(ability.can?(:manage, RentalListing)).to(be(false))
    end

    it "can update nested resources for owned listings" do
      inquiry = create(:rental_listing_inquiry, rental_listing: listing)
      tour = create(:rental_listing_tour, rental_listing: listing)
      application = create(:rental_listing_application, rental_listing: listing)

      expect(ability.can?(:update, inquiry)).to(be(true))
      expect(ability.can?(:update, tour)).to(be(true))
      expect(ability.can?(:update, application)).to(be(true))
    end
  end

  describe "default user" do
    let(:ability) { Ability.new(create(:user)) }

    it "cannot read any listings" do
      expect(ability.can?(:read, RentalListing)).to(be(false))
    end

    it "cannot read nested resources" do
      expect(ability.can?(:read, RentalListingApplication)).to(be(false))
      expect(ability.can?(:read, RentalListingInquiry)).to(be(false))
      expect(ability.can?(:read, RentalListingTour)).to(be(false))
    end
  end
end
