FactoryBot.define do
  factory(:owner) do
    sequence(:email) { |n| "owner#{n}@example.com" }
    sequence(:phone) { |n| "+1206555#{n.to_s.rjust(4, "0")}" }

    address_1 { "123 Main Street" }
    city { "New York" }
    state { "NY" }
    zip_code { "10001" }
  end
end
