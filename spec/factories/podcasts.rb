FactoryBot.define do
  factory :podcast do
    title { Faker::Lorem.words(number: 3).join(' ').titleize }
    description { Faker::Lorem.paragraph(sentence_count: 3) }
    user

    after(:build) do |podcast|
      podcast.audio_file.attach(
        io: File.open(Rails.root.join('spec', 'fixtures', 'files', 'factory_audio.mp3')),
        filename: 'factory_audio.mp3',
        content_type: 'audio/mpeg'
      )
    end
  end
end
