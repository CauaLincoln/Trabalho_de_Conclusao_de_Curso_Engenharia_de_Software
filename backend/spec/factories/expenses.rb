FactoryBot.define do
  factory :expense do
    association :user
    association :trip
    association :activity
    amount_cad { 9.99 }
    amount_brl { 9.99 }
    category { "Alimentação" }
  end
end
