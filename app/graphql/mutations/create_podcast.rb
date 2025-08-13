class Mutations::CreatePodcast < Mutations::BaseMutation
  include JwtAuthGraphql

  null true

  argument :input, Types::CreatePodcastInput, required: true

  field :podcast, Types::PodcastType
  field :errors, [ String ], null: false

  def resolve(input:)
    return { errors: [ "Unauthorized" ] } unless jwt_authenticated_in_graphql?

    title = input[:title]
    description = input[:description]
    user_id = input[:user_id]
    audio_file = input[:audio_file]

    podcast = Podcast.new(
      title: title,
      description: description,
      user_id: user_id
    )

    if audio_file
      podcast.audio_file.attach({
        io: audio_file.tempfile,
        filename: audio_file.original_filename,
        content_type: audio_file.content_type
      })
    end

    if podcast.save
      {
        podcast: podcast,
        errors: []
      }
    else
      {
        podcast: nil,
        errors: podcast.errors.full_messages
      }
    end
  end
end
