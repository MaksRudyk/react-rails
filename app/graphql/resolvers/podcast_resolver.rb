module Resolvers
  class PodcastResolver < BaseResolver
    type Types::PodcastType, null: false
    argument :id, ID

    def resolve(id:)
      ::Podcast.find(id)
    end
  end
end
