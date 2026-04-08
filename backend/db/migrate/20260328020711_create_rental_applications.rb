class CreateRentalApplications < ActiveRecord::Migration[8.1]
  def change
    create_table(:rental_applications) do |t|
      t.citext(:application_identifier, null: false)
      t.integer(:application_score)
      t.citext(:property_identifier, null: false)
      t.datetime(:submitted_at, null: false)

      t.timestamps
    end

    add_index(:rental_applications, :application_identifier, unique: true)

    add_foreign_key(
      :rental_applications,
      :rental_properties,
      column: :property_identifier,
      primary_key: :identifier,
      on_delete: :cascade
    )

    add_check_constraint(
      :rental_applications,
      "application_score >= 0 AND application_score <= 100",
      name: "chk_rental_applications_valid_score"
    )
  end
end
