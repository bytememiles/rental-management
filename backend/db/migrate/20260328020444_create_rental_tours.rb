class CreateRentalTours < ActiveRecord::Migration[8.1]
  def change
    create_table(:rental_tours) do |t|
      t.citext(:email, null: false)
      t.citext(:property_identifier, null: false)
      t.integer(:rating)
      t.citext(:timezone, null: false)
      t.datetime(:tour_at, null: false)

      t.timestamps
    end

    add_foreign_key(
      :rental_tours,
      :rental_properties,
      column: :property_identifier,
      primary_key: :identifier,
      on_delete: :cascade
    )

    add_index(:rental_tours, :email)

    add_check_constraint(
      :rental_tours,
      "rating >= 1 AND rating <= 5",
      name: "chk_rental_tours_valid_rating"
    )
  end
end
