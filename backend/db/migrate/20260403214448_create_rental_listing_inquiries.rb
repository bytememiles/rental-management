class CreateRentalListingInquiries < ActiveRecord::Migration[8.1]
  def change
    create_table(:rental_listing_inquiries) do |t|
      t.bigint(:rental_listing_id, null: false)
      t.bigint(:rental_inquiry_id, null: false)
      t.citext(:property_identifier, null: false)
      t.citext(:email, null: false)
      t.datetime(:inquiry_at, null: false)
      t.citext(:source, null: false)
      t.date(:desired_move_in)
      t.boolean(:has_cats)
      t.boolean(:has_dogs)
      t.citext(:lease_length)
      t.text(:message)
      t.datetime(:hidden_at)

      t.timestamps

      t.index(:rental_inquiry_id, unique: true)
      t.index(:rental_listing_id)
      t.index(%i[property_identifier email])
    end

    add_foreign_key(:rental_listing_inquiries, :rental_listings)
    add_foreign_key(:rental_listing_inquiries, :rental_inquiries)
  end
end
