class Podcast < ApplicationRecord
  belongs_to :user

  has_one_attached :audio_file

  validates :title, presence: true, length: { minimum: 3, maximum: 255 }
  validates :description, presence: true, length: { minimum: 10, maximum: 500 }
end
