require "rails_helper"

RSpec.describe Plan, type: :model do
  describe "seed data" do
    before do
      load(Rails.root.join("db/seeds/plans.rb"))
    end

    it "seeds the diy plan at 4%" do
      plan = described_class.find_by(name: "diy")
      expect(plan).to(be_present)
      expect(plan.percentage).to(eq(4.0))
    end

    it "seeds the full_service plan at 6%" do
      plan = described_class.find_by(name: "full_service")
      expect(plan).to(be_present)
      expect(plan.percentage).to(eq(6.0))
    end
  end
end
