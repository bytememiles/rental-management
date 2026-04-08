#!/usr/bin/env ruby
# frozen_string_literal: true

# Generates rental_listings.json from rental_properties.json.
# All dates are relative to today so regeneration produces fresh data.
#
# Run from backend/: ruby db/fixtures/generate_rental_listings.rb
#
# Reads rental_properties.json (2000 properties), selects all 2000
# (sorted by identifier), and generates listing records with deterministic
# published/unpublished dates, market rents, and marketing descriptions.

require "date"
require "json"

class RentalListingsGenerator
  LISTED_COUNT = 2000

  MARKETING_DESCRIPTIONS = [
    "Bright and spacious unit with natural light throughout. Updated kitchen with modern appliances.",
    "Charming unit with original hardwood floors. Close to public transit.",
    "Comfortable living space with central air. Laundry facilities on site.",
    "Cozy home in a quiet neighborhood. Walking distance to shops and restaurants.",
    "Garden-level unit with private patio. Freshly painted interior.",
    "Modern finishes with stainless steel appliances and granite countertops.",
    "Move-in ready with updated bathroom and kitchen. Near parks and trails.",
    "Open floor plan perfect for entertaining. Energy-efficient windows throughout.",
    "Quiet top-floor unit with vaulted ceilings. Community pool and fitness center.",
    "Recently renovated with new flooring and fresh paint. In-unit laundry included.",
    "Renovated kitchen with dishwasher and disposal. Large bedrooms with ceiling fans.",
    "Spacious layout with ample closet space. Pet-friendly community.",
    "Stylish unit with exposed brick accents. Steps from downtown dining.",
    "Sun-drenched corner unit with great views. Includes dedicated parking.",
    "Well-maintained property available for lease. Contact us for details.",
    "Well-maintained unit in a desirable location. On-site management available."
  ].freeze

  def initialize
    @fixtures_dir = __dir__
    @today = Date.today
  end

  def generate
    puts("Loading properties...")
    properties = JSON.parse(File.read(File.join(@fixtures_dir, "rental_properties.json")))
    sorted = properties.sort_by { |p| p["identifier"] }
    listed = sorted.first(LISTED_COUNT)
    puts("Selected #{listed.size} properties for listings")

    puts("Generating listings...")
    listings = listed.each_with_index.flat_map { |prop, i| build_listings(prop, i) }
    listings.sort_by! { |l| [l["identifier"], l["published_at"]] }

    path = File.join(@fixtures_dir, "rental_listings.json")
    File.write(path, JSON.pretty_generate(listings))
    puts("Wrote #{path} (#{listings.size} records)")
  end

  private

  def build_listings(prop, index)
    listing_count = listing_count_for(index)
    identifier = prop["identifier"]
    rent = prop["rent_amount"].to_f

    listings = []
    prev_unpublished = nil

    listing_count.times do |seq|
      published = published_date(index, seq, prev_unpublished)
      break if published >= @today

      is_last = seq == listing_count - 1
      lease_days = days_to_lease(index, seq)
      unpublished = published + lease_days
      prev_unpublished = unpublished

      listings <<
        {
          "identifier" => identifier,
          "market_rent" => market_rent(rent, index, seq),
          "marketing_description" => MARKETING_DESCRIPTIONS[(index + seq) % MARKETING_DESCRIPTIONS.size],
          "published_at" => format_datetime(published, hour: 1 + ((index * 3 + seq) % 20)),
          "unpublished_at" => nil
        }

      # Earlier listings always have an unpublished_at (the property was leased).
      # The latest listing uses the velocity model to decide.
      listings.last["unpublished_at"] = format_datetime(unpublished, hour: 17) unless is_last
    end

    # Apply velocity model to the latest listing.
    if listings.any?
      latest = listings.last
      published = Date.parse(latest["published_at"])
      unpublished = unpublished_date_for_latest(index, published)
      latest["unpublished_at"] = unpublished ? format_datetime(unpublished, hour: 17) : nil
    end

    listings
  end

  # Distribute multi-listing properties across the full index range so they
  # span the full time window (not clustered at recent dates).
  # Totals: 1500 single, 148 double, 152 triple → 2252 max listing records.
  def listing_count_for(index)
    bucket = (index * 7 + 3) % LISTED_COUNT
    if bucket < 152
      3
    elsif bucket < 300
      2
    else
      1
    end
  end

  # Deterministic "days to lease" matching realistic velocity:
  #   ~55% in 0-30 days, ~25% in 30-90 days, ~15% in 90-180 days, ~5% in 180+
  #
  # Uses the index+seq as a seed to pick a bucket, then a value within it.
  def days_to_lease(index, seq)
    seed = (index * 31 + seq * 17) % 100
    inner = (index * 71 + seq * 37)

    # 55%: 3-30 days
    if seed < 55
      3 + (inner % 28)
      # 25%: 30-90 days
    elsif seed < 80
      30 + (inner % 61)
      # 15%: 90-180 days
    elsif seed < 95
      90 + (inner % 91)
      # 5%: 180-365 days
    else
      180 + (inner % 186)
    end
  end

  def published_date(index, seq, prev_unpublished)
    if seq.zero?
      # First listing: spread across the past 24 months, ramping up recently.
      # Use a power curve so more listings are recent.
      # index 0 → ~24 months ago, index 1799 → ~0 days ago
      fraction = index.to_f / LISTED_COUNT
      # ~2 years
      max_days_ago = 730
      days_ago = ((1.0 - fraction) ** 1.5 * max_days_ago).round
      @today - days_ago
    else
      # Republish: 30-365 days after previous unpublished
      gap = 30 + ((index * 47 + seq * 13) % 336)
      prev_unpublished + gap
    end
  end

  # For the latest (or only) listing: if enough time has elapsed for this
  # property's days_to_lease, it's unpublished. Otherwise still active.
  def unpublished_date_for_latest(index, published)
    lease_days = days_to_lease(index, 99)
    days_since_published = (@today - published).to_i

    return nil if days_since_published <= lease_days

    published + lease_days
  end

  def market_rent(rent, index, seq)
    # 0.85-1.15 ratio, mean ~1.0, deterministic
    jitter = ((index * 71 + seq * 37) % 31 - 15) / 100.0
    (rent * (1.0 + jitter)).round(2)
  end

  def format_datetime(date, hour: 10)
    format(
      "%<y>04d-%<m>02d-%<d>02dT%<h>02d:05:43Z",
      d: date.day,
      h: hour,
      m: date.month,
      y: date.year
    )
  end
end

RentalListingsGenerator.new.generate
