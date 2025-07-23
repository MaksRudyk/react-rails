FactoryBot.define do
  factory :podcast do
    title { Faker::Lorem.words(number: 3).join(' ').titleize }
    description { Faker::Lorem.paragraph(sentence_count: 3) }
    user
  end
end
