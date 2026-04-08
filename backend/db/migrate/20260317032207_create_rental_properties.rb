class CreateRentalProperties < ActiveRecord::Migration[8.1]
  def change
    enable_extension("citext") unless extension_enabled?("citext")
    create_table(:rental_properties) do |t|
      t.citext(:identifier, null: false)
      t.citext(:full_address, null: false)
      t.decimal(:rent_amount, null: false, precision: 10, scale: 2)
      t.decimal(:latitude, null: false, precision: 10, scale: 7)
      t.decimal(:longitude, null: false, precision: 10, scale: 7)
      t.integer(:sqft, null: false)
      t.integer(:beds, null: false)
      t.decimal(:baths, null: false, precision: 3, scale: 1)

      t.timestamps
    end

    add_index(:rental_properties, :identifier, unique: true)
  end
end
