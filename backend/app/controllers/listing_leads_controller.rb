class ListingLeadsController < ApplicationController
  before_action :require_authentication

  def index
    authorize!(:read, RentalListing)
    listing = RentalListing.accessible_by(current_ability).find(params[:listing_id])
    leads = ListingLeadsQuery.new(listing_id: listing.id, include_hidden: include_hidden?).call
    pagy, paginated = pagy(:offset, leads)

    render(
      json: PaginatedResponse.as_json(
        pagy:,
        data: ListingLeadSerializer.serialize_collection(leads: paginated)
      )
    )
  end

  def show
    authorize!(:read, RentalListing)
    listing = RentalListing.accessible_by(current_ability).find(params[:listing_id])
    items = ListingLeadTimelineQuery.new(
      listing_id: listing.id,
      email: params[:email],
      include_hidden: include_hidden?
    ).call
    pagy, paginated = pagy(:offset, items)

    render(
      json: PaginatedResponse.as_json(
        pagy:,
        data: ListingLeadTimelineItemSerializer.serialize_collection(items: paginated)
      )
    )
  end

  private

  def include_hidden?
    ActiveModel::Type::Boolean.new.cast(params[:include_hidden])
  end
end

