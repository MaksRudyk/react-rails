# frozen_string_literal: true

module Types
  class PodcastType < Types::BaseObject
    include Rails.application.routes.url_helpers

    field :id, ID, null: false
    field :title, String
    field :description, String
    field :user_name, String
    field :audio_file_url, String

    def user_name
      "#{object.user.name}"
    end

    def audio_file_url
      rails_blob_url(object.audio_file, only_path: true) if object.audio_file.attached?
    end
  end
end
