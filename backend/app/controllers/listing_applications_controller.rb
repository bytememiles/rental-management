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

  def update
    authorize!(:update, RentalListingApplication)
    listing = RentalListing.accessible_by(current_ability).find(params[:listing_id])
    application = listing.rental_listing_applications.find(params[:id])
    authorize!(:update, application)

    hidden = hidden_param
    if hidden.nil?
      render(json: {error: "Missing hidden param"}, status: :unprocessable_entity)
      return
    end

    application.update!(hidden_at: hidden ? Time.current : nil)
    render(json: ListingApplicationSerializer.new(application:).as_json)
  end

  private

  def applications_scope
    listing = RentalListing.accessible_by(current_ability).find(params[:listing_id])
    scope = listing.rental_listing_applications
    scope = scope.where(hidden_at: nil) unless include_hidden?
    scope
      .includes(rental_application: :rental_applicants)
      .order(submitted_at: :desc)
  end

  def include_hidden?
    ActiveModel::Type::Boolean.new.cast(params[:include_hidden])
  end

  def hidden_param
    return nil unless params.key?(:hidden)

    ActiveModel::Type::Boolean.new.cast(params[:hidden])
  end
end
