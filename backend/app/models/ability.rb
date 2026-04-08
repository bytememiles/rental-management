class Ability
  include CanCan::Ability

  NESTED_MODELS = [RentalListingApplication, RentalListingInquiry, RentalListingTour].freeze

  def initialize(user)
    return unless user

    if user.role == "admin"
      admin_abilities
    elsif user.owner_id.present?
      owner_abilities(user.owner_id)
    end
  end

  private

  def admin_abilities
    can(:manage, RentalListing)
    NESTED_MODELS.each { |model| can(%i[read update], model) }
  end

  def owner_abilities(owner_id)
    identifiers = RentalPropertyPlan.where(owner_id:).pluck(:property_identifier)
    can(:read, RentalListing, identifier: identifiers)
    NESTED_MODELS.each { |model| can(%i[read update], model, rental_listing: {identifier: identifiers}) }
  end
end
