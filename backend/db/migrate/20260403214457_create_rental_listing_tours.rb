class CreateRentalListingTours < ActiveRecord::Migration[8.1]
  def change
    create_table(:rental_listing_tours) do |t|
      t.bigint(:rental_listing_id, null: false)
      t.bigint(:rental_tour_id, null: false)
      t.citext(:property_identifier, null: false)
      t.citext(:email, null: false)
      t.datetime(:tour_at, null: false)
      t.integer(:rating)
      t.datetime(:hidden_at)

      t.timestamps

      t.index(:rental_tour_id, unique: true)
      t.index(:rental_listing_id)
      t.index(%i[property_identifier email])
    end

    add_foreign_key(:rental_listing_tours, :rental_listings)
    add_foreign_key(:rental_listing_tours, :rental_tours)
  end
end
