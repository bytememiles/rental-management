class CreateRentalLeases < ActiveRecord::Migration[8.1]
  def change
    create_table(:rental_leases) do |t|
      t.citext(:application_identifier, null: false)
      t.date(:end_date, null: false)
      t.citext(:property_identifier, null: false)
      t.float(:rent_amount, null: false)
      t.float(:security_deposit_amount, null: false)
      t.date(:start_date, null: false)
      t.citext(:status, null: false)

      t.timestamps
    end

    add_foreign_key(
      :rental_leases,
      :rental_properties,
      column: :property_identifier,
      primary_key: :identifier,
      on_delete: :cascade
    )

    add_foreign_key(
      :rental_leases,
      :rental_applications,
      column: :application_identifier,
      primary_key: :application_identifier
    )

    add_check_constraint(
      :rental_leases,
      "status IN ('draft', 'owner_signed', 'fully_signed', 'cancelled')",
      name: "chk_rental_leases_valid_status"
    )
  end
end
