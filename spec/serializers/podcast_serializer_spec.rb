require "rails_helper"

RSpec.describe PodcastSerializer, type: :serializer do
  let(:user) { create(:user) }
  let(:podcast) { create(:podcast, user: user) }
  let(:serializer) { PodcastSerializer.new(podcast) }
  let(:serialized_data) { JSON.parse(serializer.to_json) }

  describe "serialized attributes" do
    it "includes the expected attributes" do
      expect(serialized_data.keys).to contain_exactly("id", "title", "description", "user", "audio_file_url")
    end

    it "serializes the id" do
      expect(serialized_data["id"]).to eq(podcast.id)
    end

    it "serializes the title" do
      expect(serialized_data["title"]).to eq(podcast.title)
    end

    it "serializes the description" do
      expect(serialized_data["description"]).to eq(podcast.description)
    end
  end

  describe "nested user serialization" do
    it "includes user data" do
      expect(serialized_data["user"]).to be_present
    end

    it "serializes user with correct attributes" do
      expect(serialized_data["user"].keys).to contain_exactly("id", "email", "name")
    end

    it "serializes user id correctly" do
      expect(serialized_data["user"]["id"]).to eq(user.id)
    end

    it "serializes user email correctly" do
      expect(serialized_data["user"]["email"]).to eq(user.email)
    end

    it "serializes user name correctly" do
      expect(serialized_data["user"]["name"]).to eq(user.name)
    end
  end

  describe "data types" do
    it "returns id as integer" do
      expect(serialized_data["id"]).to be_a(Integer)
    end

    it "returns title as string" do
      expect(serialized_data["title"]).to be_a(String)
    end

    it "returns description as string" do
      expect(serialized_data["description"]).to be_a(String)
    end

    it "returns user as hash" do
      expect(serialized_data["user"]).to be_a(Hash)
    end
  end

  describe "validation compliance" do
    it "includes title within length constraints" do
      expect(serialized_data["title"].length).to be >= 3
      expect(serialized_data["title"].length).to be <= 255
    end

    it "includes description within length constraints" do
      expect(serialized_data["description"].length).to be >= 10
      expect(serialized_data["description"].length).to be <= 500
    end
  end

  context "when podcast has no user (edge case)" do
    let(:podcast_without_user) { build(:podcast, user: nil) }
    let(:serializer_without_user) { PodcastSerializer.new(podcast_without_user) }

    it "handles missing user gracefully" do
      expect { serializer_without_user.to_json }.not_to raise_error
    end
  end
end
