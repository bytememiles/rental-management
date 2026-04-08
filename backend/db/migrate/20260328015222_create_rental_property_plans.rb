class CreateRentalPropertyPlans < ActiveRecord::Migration[8.1]
  def change
    create_table(:rental_property_plans) do |t|
      t.references(:owner, null: false, foreign_key: true)
      t.citext(:plan_name, null: false)
      t.citext(:property_identifier, null: false)

      t.timestamps
    end

    add_index(:rental_property_plans, :property_identifier, unique: true)

    add_foreign_key(
      :rental_property_plans,
      :rental_properties,
      column: :property_identifier,
      primary_key: :identifier,
      on_delete: :cascade
    )

    add_foreign_key(
      :rental_property_plans,
      :plans,
      column: :plan_name,
      primary_key: :name
    )
  end
end
