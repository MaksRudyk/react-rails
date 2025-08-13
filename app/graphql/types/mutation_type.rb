# frozen_string_literal: true

module Types
  class MutationType < Types::BaseObject
    field :create_podcast, mutation: Mutations::CreatePodcast
  end
end
