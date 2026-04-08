# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2026_04_06_213701) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "btree_gist"
  enable_extension "citext"
  enable_extension "pg_catalog.plpgsql"

  create_table "owners", force: :cascade do |t|
    t.citext "address_1", null: false
    t.citext "city", null: false
    t.datetime "created_at", null: false
    t.citext "email", null: false
    t.string "phone", null: false
    t.citext "state", null: false
    t.citext "unit"
    t.datetime "updated_at", null: false
    t.citext "zip_code", null: false
    t.index ["email"], name: "index_owners_on_email", unique: true
    t.index ["phone"], name: "index_owners_on_phone", unique: true
    t.check_constraint "state ~* '^(AL|AK|AZ|AR|CA|CO|CT|DE|DC|FL|GA|HI|ID|IL|IN|IA|KS|KY|LA|ME|MD|MA|MI|MN|MS|MO|MT|NE|NV|NH|NJ|NM|NY|NC|ND|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VT|VA|WA|WV|WI|WY)$'::citext", name: "chk_owners_valid_state"
    t.check_constraint "zip_code ~* '^\\d{5}(-\\d{4})?$'::citext", name: "chk_owners_valid_zip_code"
  end

  create_table "plans", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.citext "name", null: false
    t.decimal "percentage", precision: 4, scale: 2, null: false
    t.datetime "updated_at", null: false
    t.index ["name"], name: "index_plans_on_name", unique: true
  end

  create_table "rental_applicants", force: :cascade do |t|
    t.integer "applicant_score"
    t.citext "application_identifier", null: false
    t.datetime "created_at", null: false
    t.citext "email", null: false
    t.citext "first_name", null: false
    t.citext "last_name", null: false
    t.string "phone", null: false
    t.datetime "submitted_at", null: false
    t.datetime "updated_at", null: false
    t.index ["application_identifier", "email"], name: "index_rental_applicants_on_application_identifier_and_email", unique: true
    t.check_constraint "applicant_score >= 0 AND applicant_score <= 100", name: "chk_rental_applicants_valid_score"
  end

  create_table "rental_applications", force: :cascade do |t|
    t.citext "application_identifier", null: false
    t.integer "application_score"
    t.datetime "created_at", null: false
    t.citext "property_identifier", null: false
    t.datetime "submitted_at", null: false
    t.datetime "updated_at", null: false
    t.index ["application_identifier"], name: "index_rental_applications_on_application_identifier", unique: true
    t.index ["property_identifier"], name: "index_rental_applications_on_property_identifier"
    t.check_constraint "application_score >= 0 AND application_score <= 100", name: "chk_rental_applications_valid_score"
  end

  create_table "rental_inquiries", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.date "desired_move_in"
    t.citext "email", null: false
    t.boolean "has_cats"
    t.boolean "has_dogs"
    t.datetime "inquiry_at", null: false
    t.citext "lease_length"
    t.text "message"
    t.string "phone"
    t.citext "property_identifier", null: false
    t.citext "source", null: false
    t.datetime "updated_at", null: false
    t.index ["email", "property_identifier"], name: "index_rental_inquiries_on_email_and_property_identifier"
    t.index ["property_identifier"], name: "index_rental_inquiries_on_property_identifier"
  end

  create_table "rental_leases", force: :cascade do |t|
    t.citext "application_identifier", null: false
    t.datetime "created_at", null: false
    t.date "end_date", null: false
    t.citext "property_identifier", null: false
    t.float "rent_amount", null: false
    t.float "security_deposit_amount", null: false
    t.date "start_date", null: false
    t.citext "status", null: false
    t.datetime "updated_at", null: false
    t.index ["property_identifier"], name: "index_rental_leases_on_property_identifier"
    t.check_constraint "status = ANY (ARRAY['draft'::citext, 'owner_signed'::citext, 'fully_signed'::citext, 'cancelled'::citext])", name: "chk_rental_leases_valid_status"
  end

  create_table "rental_listing_applications", force: :cascade do |t|
    t.citext "application_identifier", null: false
    t.integer "application_score"
    t.datetime "created_at", null: false
    t.datetime "hidden_at"
    t.citext "property_identifier", null: false
    t.bigint "rental_application_id", null: false
    t.bigint "rental_lease_id"
    t.bigint "rental_listing_id", null: false
    t.datetime "submitted_at", null: false
    t.datetime "updated_at", null: false
    t.index ["application_identifier"], name: "index_rental_listing_applications_on_application_identifier"
    t.index ["rental_application_id"], name: "index_rental_listing_applications_on_rental_application_id", unique: true
    t.index ["rental_listing_id"], name: "index_rental_listing_applications_on_rental_listing_id"
  end

  create_table "rental_listing_inquiries", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.date "desired_move_in"
    t.citext "email", null: false
    t.boolean "has_cats"
    t.boolean "has_dogs"
    t.datetime "hidden_at"
    t.datetime "inquiry_at", null: false
    t.citext "lease_length"
    t.text "message"
    t.citext "property_identifier", null: false
    t.bigint "rental_inquiry_id", null: false
    t.bigint "rental_listing_id", null: false
    t.citext "source", null: false
    t.datetime "updated_at", null: false
    t.index ["property_identifier", "email"], name: "idx_on_property_identifier_email_2177ac9701"
    t.index ["rental_inquiry_id"], name: "index_rental_listing_inquiries_on_rental_inquiry_id", unique: true
    t.index ["rental_listing_id"], name: "index_rental_listing_inquiries_on_rental_listing_id"
  end

  create_table "rental_listing_tours", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.citext "email", null: false
    t.datetime "hidden_at"
    t.citext "property_identifier", null: false
    t.integer "rating"
    t.bigint "rental_listing_id", null: false
    t.bigint "rental_tour_id", null: false
    t.datetime "tour_at", null: false
    t.datetime "updated_at", null: false
    t.index ["property_identifier", "email"], name: "index_rental_listing_tours_on_property_identifier_and_email"
    t.index ["rental_listing_id"], name: "index_rental_listing_tours_on_rental_listing_id"
    t.index ["rental_tour_id"], name: "index_rental_listing_tours_on_rental_tour_id", unique: true
  end

  create_table "rental_listings", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.citext "identifier", null: false
    t.float "market_rent", default: 0.0, null: false
    t.text "marketing_description"
    t.datetime "published_at", null: false
    t.datetime "unpublished_at"
    t.datetime "updated_at", null: false
    t.index ["identifier", "published_at", "unpublished_at"], name: "idx_on_identifier_published_at_unpublished_at_2801245ff6", unique: true
    t.index ["identifier"], name: "index_rental_listings_one_active_per_property", unique: true, where: "(unpublished_at IS NULL)"
    t.check_constraint "unpublished_at IS NULL OR unpublished_at > published_at", name: "chk_unpublished_after_published"
    t.exclusion_constraint "lower((identifier)::text) WITH =, tsrange(published_at, unpublished_at) WITH &&", using: :gist, name: "excl_no_overlapping_listing_dates"
  end

  create_table "rental_properties", force: :cascade do |t|
    t.decimal "baths", precision: 3, scale: 1, null: false
    t.integer "beds", null: false
    t.datetime "created_at", null: false
    t.citext "full_address", null: false
    t.citext "identifier", null: false
    t.decimal "latitude", precision: 10, scale: 7, null: false
    t.decimal "longitude", precision: 10, scale: 7, null: false
    t.decimal "rent_amount", precision: 10, scale: 2, null: false
    t.integer "sqft", null: false
    t.datetime "updated_at", null: false
    t.index ["identifier"], name: "index_rental_properties_on_identifier", unique: true
  end

  create_table "rental_property_plans", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.bigint "owner_id", null: false
    t.citext "plan_name", null: false
    t.citext "property_identifier", null: false
    t.datetime "updated_at", null: false
    t.index ["owner_id"], name: "index_rental_property_plans_on_owner_id"
    t.index ["property_identifier"], name: "index_rental_property_plans_on_property_identifier", unique: true
  end

  create_table "rental_tours", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.citext "email", null: false
    t.citext "property_identifier", null: false
    t.integer "rating"
    t.citext "timezone", null: false
    t.datetime "tour_at", null: false
    t.datetime "updated_at", null: false
    t.index ["email", "property_identifier"], name: "index_rental_tours_on_email_and_property_identifier"
    t.index ["email"], name: "index_rental_tours_on_email"
    t.index ["property_identifier"], name: "index_rental_tours_on_property_identifier"
    t.check_constraint "rating >= 1 AND rating <= 5", name: "chk_rental_tours_valid_rating"
  end

  create_table "users", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.citext "email", null: false
    t.bigint "owner_id"
    t.string "password_digest", null: false
    t.citext "role", default: "default", null: false
    t.datetime "updated_at", null: false
    t.index ["email"], name: "index_users_on_email", unique: true
    t.index ["owner_id"], name: "index_users_on_owner_id", unique: true, where: "(owner_id IS NOT NULL)"
    t.check_constraint "role = ANY (ARRAY['default'::citext, 'admin'::citext])", name: "chk_users_valid_role"
  end

  add_foreign_key "rental_applicants", "rental_applications", column: "application_identifier", primary_key: "application_identifier"
  add_foreign_key "rental_applications", "rental_properties", column: "property_identifier", primary_key: "identifier", on_delete: :cascade
  add_foreign_key "rental_inquiries", "rental_properties", column: "property_identifier", primary_key: "identifier", on_delete: :cascade
  add_foreign_key "rental_leases", "rental_applications", column: "application_identifier", primary_key: "application_identifier"
  add_foreign_key "rental_leases", "rental_properties", column: "property_identifier", primary_key: "identifier", on_delete: :cascade
  add_foreign_key "rental_listing_applications", "rental_applications"
  add_foreign_key "rental_listing_applications", "rental_leases"
  add_foreign_key "rental_listing_applications", "rental_listings"
  add_foreign_key "rental_listing_inquiries", "rental_inquiries"
  add_foreign_key "rental_listing_inquiries", "rental_listings"
  add_foreign_key "rental_listing_tours", "rental_listings"
  add_foreign_key "rental_listing_tours", "rental_tours"
  add_foreign_key "rental_listings", "rental_properties", column: "identifier", primary_key: "identifier", on_delete: :cascade
  add_foreign_key "rental_property_plans", "owners"
  add_foreign_key "rental_property_plans", "plans", column: "plan_name", primary_key: "name"
  add_foreign_key "rental_property_plans", "rental_properties", column: "property_identifier", primary_key: "identifier", on_delete: :cascade
  add_foreign_key "rental_tours", "rental_properties", column: "property_identifier", primary_key: "identifier", on_delete: :cascade
  add_foreign_key "users", "owners"
end
