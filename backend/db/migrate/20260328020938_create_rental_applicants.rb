class CreateRentalApplicants < ActiveRecord::Migration[8.1]
  def change
    create_table(:rental_applicants) do |t|
      t.citext(:application_identifier, null: false)
      t.integer(:applicant_score)
      t.citext(:email, null: false)
      t.citext(:first_name, null: false)
      t.citext(:last_name, null: false)
      t.string(:phone, null: false)
      t.datetime(:submitted_at, null: false)

      t.timestamps

      t.index(%i[application_identifier email], unique: true)
    end

    add_foreign_key(
      :rental_applicants,
      :rental_applications,
      column: :application_identifier,
      primary_key: :application_identifier
    )

    add_check_constraint(
      :rental_applicants,
      "applicant_score >= 0 AND applicant_score <= 100",
      name: "chk_rental_applicants_valid_score"
    )
  end
end
