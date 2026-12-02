FactoryBot.define do
  factory :activity do
    day { nil }
    title { "MyString" }
    description { "MyText" }
    location_name { "MyString" }
    latitude { "9.99" }
    longitude { "9.99" }
    start_time { "2026-07-03 17:43:18" }
    end_time { "2026-07-03 17:43:18" }
  end
end
