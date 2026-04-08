class CreatePlans < ActiveRecord::Migration[8.1]
  def change
    create_table(:plans) do |t|
      t.citext(:name, null: false)
      t.decimal(:percentage, null: false, precision: 4, scale: 2)

      t.timestamps
    end

    add_index(:plans, :name, unique: true)
  end
end
