class PodcastSerializer
  include JSONAPI::Serializer

  attributes :id, :title, :description

  attribute :user do |podcast|
    {
      id: podcast.user.id,
      name: podcast.user.name,
      email: podcast.user.email
    }
  end
end
