class PodcastSerializer < ActiveModel::Serializer
  attributes :id, :title, :description
  belongs_to :user, serializer: UserSerializer
end
