class ListingSerializer
  def initialize(listing:, include_lease_summary: false)
    @include_lease_summary = include_lease_summary
    @listing = listing
  end

  def self.serialize_collection(listings:)
    listings.map { |listing| new(listing:).as_json }
  end

  def as_json
    result = property_attributes.merge(listing_attributes)
    result = result.merge(lease_summary:) if @include_lease_summary
    result
  end

  private

  attr_reader :include_lease_summary, :listing

  def lease_summary
    LeaseSummaryQuery.new(listing:).call
  end

  def listing_attributes
    {
      days_on_market: listing.days_on_market,
      id: listing.id,
      identifier: listing.identifier,
      market_rent: listing.market_rent,
      marketing_description: listing.marketing_description,
      published_at: listing.published_at,
      status: listing.unpublished_at.nil? ? "active" : "inactive",
      unpublished_at: listing.unpublished_at
    }
  end

  def property_attributes
    {
      address: listing.full_address,
      baths: listing.baths.to_f,
      beds: listing.beds,
      rent_amount: listing.rent_amount.to_f,
      sqft: listing.sqft
    }
  end
end
