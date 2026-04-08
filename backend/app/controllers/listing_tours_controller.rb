class ListingToursController < ApplicationController
  before_action :require_authentication

  def index
    authorize!(:read, RentalListingTour)
    listing = RentalListing.accessible_by(current_ability).find(params[:listing_id])
    scope = listing.rental_listing_tours
    scope = scope.where(hidden_at: nil) unless include_hidden?
    pagy, paginated = pagy(:offset, scope.order(tour_at: :desc))
    render(json: PaginatedResponse.as_json(pagy:, data: ListingTourSerializer.serialize_collection(tours: paginated)))
  end

  def update
    authorize!(:update, RentalListingTour)
    listing = RentalListing.accessible_by(current_ability).find(params[:listing_id])
    tour = listing.rental_listing_tours.find(params[:id])
    authorize!(:update, tour)

    hidden = hidden_param
    if hidden.nil?
      render(json: {error: "Missing hidden param"}, status: :unprocessable_entity)
      return
    end

    tour.update!(hidden_at: hidden ? Time.current : nil)
    render(json: ListingTourSerializer.new(tour:).as_json)
  end

  private

  def include_hidden?
    ActiveModel::Type::Boolean.new.cast(params[:include_hidden])
  end

  def hidden_param
    return nil unless params.key?(:hidden)

    ActiveModel::Type::Boolean.new.cast(params[:hidden])
  end
end
