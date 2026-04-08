class CreateOwners < ActiveRecord::Migration[8.1]
  def change
    create_table(:owners) do |t|
      t.citext(:address_1, null: false)
      t.citext(:city, null: false)
      t.citext(:email, null: false)
      t.string(:phone, null: false)
      t.citext(:state, null: false)
      t.citext(:unit)
      t.citext(:zip_code, null: false)

      t.timestamps
    end

    add_index(:owners, :email, unique: true)
    add_index(:owners, :phone, unique: true)

    add_check_constraint(
      :owners,
      "state ~* '^(AL|AK|AZ|AR|CA|CO|CT|DE|DC|FL|GA|HI|ID|IL|IN|IA|KS|KY|LA|ME|MD|MA|MI|MN|MS|MO|MT|NE|NV|NH|NJ|NM|NY|NC|ND|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VT|VA|WA|WV|WI|WY)$'",
      name: "chk_owners_valid_state"
    )

    add_check_constraint(
      :owners,
      "zip_code ~* '^\\d{5}(-\\d{4})?$'",
      name: "chk_owners_valid_zip_code"
    )
  end
end
