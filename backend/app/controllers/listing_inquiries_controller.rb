class ListingInquiriesController < ApplicationController
  before_action :require_authentication

  def index
    authorize!(:read, RentalListingInquiry)
    listing = RentalListing.accessible_by(current_ability).find(params[:listing_id])
    scope = listing.rental_listing_inquiries
    scope = scope.where(hidden_at: nil) unless include_hidden?
    pagy, paginated = pagy(:offset, scope.order(inquiry_at: :desc))
    render(
      json: PaginatedResponse.as_json(pagy:, data: ListingInquirySerializer.serialize_collection(inquiries: paginated))
    )
  end

  def update
    authorize!(:update, RentalListingInquiry)
    listing = RentalListing.accessible_by(current_ability).find(params[:listing_id])
    inquiry = listing.rental_listing_inquiries.find(params[:id])
    authorize!(:update, inquiry)

    hidden = hidden_param
    if hidden.nil?
      render(json: {error: "Missing hidden param"}, status: :unprocessable_entity)
      return
    end

    inquiry.update!(hidden_at: hidden ? Time.current : nil)
    render(json: ListingInquirySerializer.new(inquiry:).as_json)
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
