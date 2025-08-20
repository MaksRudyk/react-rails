# frozen_string_literal: true

module Types
  class CreatePodcastInput < Types::BaseInputObject
    argument :title, String, required: true
    argument :description, String, required: true
    argument :user_id, ID, required: true
    argument :audio_file, ApolloUploadServer::Upload, required: false
  end
end
