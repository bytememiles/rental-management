class PaginatedResponse
  def self.as_json(pagy:, data:)
    {
      data:,
      pagy: {count: pagy.count, page: pagy.page, pages: pagy.pages}
    }
  end
end
