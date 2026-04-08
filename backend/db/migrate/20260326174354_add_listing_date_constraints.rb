class AddListingDateConstraints < ActiveRecord::Migration[8.1]
  def up
    execute("CREATE EXTENSION IF NOT EXISTS btree_gist")

    add_check_constraint(
      :rental_listings,
      "unpublished_at IS NULL OR unpublished_at > published_at",
      name: "chk_unpublished_after_published"
    )

    execute(
      <<~SQL
        ALTER TABLE rental_listings
        ADD CONSTRAINT excl_no_overlapping_listing_dates
        EXCLUDE USING gist (
          LOWER(identifier::text) WITH =,
          tsrange(published_at, unpublished_at) WITH &&
        )
      SQL
    )
  end

  def down
    execute("ALTER TABLE rental_listings DROP CONSTRAINT excl_no_overlapping_listing_dates")
    remove_check_constraint(:rental_listings, name: "chk_unpublished_after_published")
    execute("DROP EXTENSION IF EXISTS btree_gist")
  end
end
