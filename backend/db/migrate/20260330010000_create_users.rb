class CreateUsers < ActiveRecord::Migration[8.1]
  def change
    create_table(:users) do |t|
      t.citext(:email, null: false)
      t.bigint(:owner_id)
      t.string(:password_digest, null: false)
      t.citext(:role, null: false, default: "default")

      t.timestamps
    end

    add_index(:users, :email, unique: true)
    add_index(:users, :owner_id, unique: true, where: "owner_id IS NOT NULL")

    add_check_constraint(
      :users,
      "role = ANY (ARRAY['default'::citext, 'admin'::citext])",
      name: "chk_users_valid_role"
    )

    add_foreign_key(:users, :owners)
  end
end
