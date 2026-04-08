class AddIndexesForListingLeadActivities < ActiveRecord::Migration[8.1]
  def change
    add_index(:rental_applications, :property_identifier)
    add_index(:rental_inquiries, %i[email property_identifier])
    add_index(:rental_inquiries, :property_identifier)
    add_index(:rental_leases, :property_identifier)
    add_index(:rental_tours, %i[email property_identifier])
    add_index(:rental_tours, :property_identifier)
  end
end
