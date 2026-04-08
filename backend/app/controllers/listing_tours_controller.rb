class ListingToursController < ApplicationController
  before_action :require_authentication

  def index
    authorize!(:read, RentalListingTour)
    listing = RentalListing.accessible_by(current_ability).find(params[:listing_id])
    pagy, paginated = pagy(:offset, listing.rental_listing_tours.order(tour_at: :desc))
    render(json: PaginatedResponse.as_json(pagy:, data: ListingTourSerializer.serialize_collection(tours: paginated)))
  end
end
