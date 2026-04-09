class ListingsController < ApplicationController
  before_action :require_authentication

  def index
    authorize!(:read, RentalListing)
    scope = RentalListing.accessible_by(current_ability)
    listings = ListingsQuery.new(params:, scope:).call
    pagy, paginated = pagy(:offset, listings)
    render(json: PaginatedResponse.as_json(pagy:, data: ListingSerializer.serialize_collection(listings: paginated)))
  rescue ListingsQuery::InvalidFilterError => e
    render(json: {error: e.message}, status: :unprocessable_entity)
  end

  def show
    authorize!(:read, RentalListing)
    scope = RentalListing.accessible_by(current_ability)
    listing = ListingsQuery.new(params: {}, scope:).call.find(params[:id])
    render(json: ListingSerializer.new(listing:, include_lease_summary: true).as_json)
  end
end
