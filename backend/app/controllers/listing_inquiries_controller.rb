class ListingInquiriesController < ApplicationController
  before_action :require_authentication

  def index
    authorize!(:read, RentalListingInquiry)
    listing = RentalListing.accessible_by(current_ability).find(params[:listing_id])
    pagy, paginated = pagy(:offset, listing.rental_listing_inquiries.order(inquiry_at: :desc))
    render(
      json: PaginatedResponse.as_json(pagy:, data: ListingInquirySerializer.serialize_collection(inquiries: paginated))
    )
  end
end
