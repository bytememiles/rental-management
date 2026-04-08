class ListingTourSerializer
  FIELDS = %i[email hidden_at id rating tour_at].freeze

  def initialize(tour:)
    @tour = tour
  end

  def self.serialize_collection(tours:)
    tours.map { |tour| new(tour:).as_json }
  end

  def as_json
    {
      email: tour.email,
      hidden_at: tour.hidden_at,
      id: tour.id,
      rating: tour.rating,
      tour_at: tour.tour_at
    }
  end

  private

  attr_reader :tour
end
