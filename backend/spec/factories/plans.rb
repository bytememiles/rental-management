FactoryBot.define do
  factory(:plan) do
    sequence(:name) { |n| "plan_#{n}" }

    percentage { 5.0 }
  end
end
