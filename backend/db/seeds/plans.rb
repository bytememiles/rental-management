plans = [
  Plan.new(name: "diy", percentage: 4.0),
  Plan.new(name: "full_service", percentage: 6.0)
]

Plan.import(
  plans,
  on_duplicate_key_update: {
    conflict_target: [:name],
    columns: %i[percentage updated_at]
  }
)

Rails.logger.info("Seeded #{Plan.count} plans")
