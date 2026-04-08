class ListingApplicationsController < ApplicationController
  before_action :require_authentication

  def index
    authorize!(:read, RentalListingApplication)
    pagy, paginated = pagy(:offset, applications_scope)
    render(
      json: PaginatedResponse.as_json(
        pagy:,
        data: ListingApplicationSerializer.serialize_collection(applications: paginated)
      )
    )
  end

  private

  def applications_scope
    listing = RentalListing.accessible_by(current_ability).find(params[:listing_id])
    listing
      .rental_listing_applications
      .includes(rental_application: :rental_applicants)
      .order(submitted_at: :desc)
  end
end
