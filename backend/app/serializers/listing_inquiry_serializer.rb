class ListingInquirySerializer
  FIELDS = %i[
    desired_move_in
    email
    has_cats
    has_dogs
    hidden_at
    id
    inquiry_at
    lease_length
    message
    source
  ].freeze

  def initialize(inquiry:)
    @inquiry = inquiry
  end

  def self.serialize_collection(inquiries:)
    inquiries.map { |inquiry| new(inquiry:).as_json }
  end

  def as_json
    FIELDS.to_h { |field| [field, inquiry.public_send(field)] }
  end

  private

  attr_reader :inquiry
end
