class LeaseSummaryQuery
  def initialize(listing:)
    @listing = listing
  end

  def call
    {
      counts: counts,
      fully_signed_lease: fully_signed_lease
    }
  end

  private

  attr_reader :listing

  def counts
    status_counts = listing.rental_leases.group(:status).count
    {
      cancelled: status_counts.fetch("cancelled", 0),
      draft: status_counts.fetch("draft", 0),
      fully_signed: status_counts.fetch("fully_signed", 0),
      owner_signed: status_counts.fetch("owner_signed", 0),
      total: status_counts.values.sum
    }
  end

  def fully_signed_lease
    lease = listing.rental_leases.find_by(status: "fully_signed")
    return unless lease

    {
      end_date: lease.end_date,
      start_date: lease.start_date
    }
  end
end
