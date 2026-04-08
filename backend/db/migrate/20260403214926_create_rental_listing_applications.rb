class CreateRentalListingApplications < ActiveRecord::Migration[8.1]
  def change
    create_table(:rental_listing_applications) do |t|
      t.bigint(:rental_listing_id, null: false)
      t.bigint(:rental_application_id, null: false)
      t.bigint(:rental_lease_id)
      t.citext(:application_identifier, null: false)
      t.citext(:property_identifier, null: false)
      t.datetime(:submitted_at, null: false)
      t.integer(:application_score)
      t.datetime(:hidden_at)

      t.timestamps

      t.index(:rental_application_id, unique: true)
      t.index(:rental_listing_id)
      t.index(:application_identifier)
    end

    add_foreign_key(:rental_listing_applications, :rental_listings)
    add_foreign_key(:rental_listing_applications, :rental_applications)
    add_foreign_key(:rental_listing_applications, :rental_leases)
  end
end
