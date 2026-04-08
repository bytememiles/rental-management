require "rails_helper"

RSpec.describe PaginatedResponse do
  describe ".as_json" do
    it "returns data and pagy metadata" do
      pagy = instance_double(Pagy::Offset, count: 25, page: 2, pages: 3)
      data = [{id: 1}, {id: 2}]

      result = described_class.as_json(pagy:, data:)

      expect(result).to(
        eq(
          {
            data: [{id: 1}, {id: 2}],
            pagy: {count: 25, page: 2, pages: 3}
          }
        )
      )
    end

    it "handles empty data" do
      pagy = instance_double(Pagy::Offset, count: 0, page: 1, pages: 0)

      result = described_class.as_json(pagy:, data: [])

      expect(result).to(
        eq(
          {
            data: [],
            pagy: {count: 0, page: 1, pages: 0}
          }
        )
      )
    end
  end
end
