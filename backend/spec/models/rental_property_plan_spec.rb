require "rails_helper"

RSpec.describe RentalPropertyPlan, type: :model do
  describe "unique property constraint" do
    let(:owner) { create(:owner) }
    let(:property) { create(:rental_property) }

    before do
      load(Rails.root.join("db/seeds/plans.rb"))
    end

    it "prevents multiple plans for the same property" do
      create(
        :rental_property_plan,
        owner_id: owner.id,
        plan_name: "diy",
        property_identifier: property.identifier
      )

      expect {
        create(
          :rental_property_plan,
          owner_id: owner.id,
          plan_name: "full_service",
          property_identifier: property.identifier
        )
      }
        .to(raise_error(ActiveRecord::RecordNotUnique))
    end
  end
end
