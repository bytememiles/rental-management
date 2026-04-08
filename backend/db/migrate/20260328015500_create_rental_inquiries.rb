class CreateRentalInquiries < ActiveRecord::Migration[8.1]
  def change
    create_table(:rental_inquiries) do |t|
      t.date(:desired_move_in)
      t.citext(:email, null: false)
      t.boolean(:has_cats)
      t.boolean(:has_dogs)
      t.datetime(:inquiry_at, null: false)
      t.citext(:lease_length)
      t.text(:message)
      t.string(:phone)
      t.citext(:property_identifier, null: false)
      t.citext(:source, null: false)

      t.timestamps
    end

    add_foreign_key(
      :rental_inquiries,
      :rental_properties,
      column: :property_identifier,
      primary_key: :identifier,
      on_delete: :cascade
    )
  end
end
