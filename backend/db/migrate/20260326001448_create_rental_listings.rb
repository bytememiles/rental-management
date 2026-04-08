class CreateRentalListings < ActiveRecord::Migration[8.1]
  def change
    create_table(:rental_listings) do |t|
      t.citext(:identifier, null: false)
      t.datetime(:published_at, null: false)
      t.datetime(:unpublished_at)
      t.float(:market_rent, null: false, default: 0.0)
      t.text(:marketing_description)

      t.timestamps
    end

    add_foreign_key(
      :rental_listings,
      :rental_properties,
      column: :identifier,
      primary_key: :identifier,
      on_delete: :cascade
    )
    add_index(:rental_listings, %i[identifier published_at unpublished_at], unique: true)
    add_index(
      :rental_listings,
      :identifier,
      unique: true,
      where: "unpublished_at IS NULL",
      name: "index_rental_listings_one_active_per_property"
    )
  end
end
