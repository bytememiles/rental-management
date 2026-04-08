class ListingLeadTimelineItemSerializer
  FIELDS = %i[
    activity_type
    activity_id
    occurred_at
    hidden_at
    message
    source
    desired_move_in
    lease_length
    rating
    application_identifier
    application_score
    submitted_at
  ].freeze

  def initialize(item:)
    @item = item
  end

  def self.serialize_collection(items:)
    items.map { |item| new(item:).as_json }
  end

  def as_json
    FIELDS.to_h { |field| [field, item.public_send(field)] }
  end

  private

  attr_reader :item
end

