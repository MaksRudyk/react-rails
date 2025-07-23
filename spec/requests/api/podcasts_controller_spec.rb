require "rails_helper"

describe Api::PodcastsController, type: :request do
  let(:user) { create(:user) }
  let(:valid_attributes) { { title: "New Podcast", description: "Podcast description" } }

  describe "GET #index" do
    let!(:podcasts) { create_list(:podcast, 3) }

    it "returns a success response" do
      get api_podcasts_path

      expect(response).to be_successful
      expect(JSON.parse(response.body).size).to eq(3)
    end
  end

  describe "GET #show" do
    let(:podcast) { create(:podcast) }

    it "returns a success response" do
      get api_podcast_path(podcast)

      expect(response).to be_successful
      expect(JSON.parse(response.body)["id"]).to eq(podcast.id)
    end
  end

  describe "POST #create" do
    context "when user is authenticated" do
      before do
        sign_in user
      end

      it "creates a new podcast" do
        expect {
          post api_podcasts_path, params: { podcast: valid_attributes }
        }.to change(Podcast, :count).by(1)

        expect(response).to be_successful
        expect(JSON.parse(response.body)["title"]).to eq("New Podcast")
      end

      it "returns unprocessable entity for invalid attributes" do
        post api_podcasts_path, params: { podcast: { title: "", description: "" } }

        expect(response).to be_unprocessable
        expect(JSON.parse(response.body)).to include("title", "description")
      end
    end

    context "when user is not authenticated" do
      it "does not create a new podcast" do
        expect {
          post api_podcasts_path, params: { podcast: valid_attributes }
        }.to change(Podcast, :count).by(0)

        expect(response).to be_unauthorized
      end
    end
  end

  describe "PUT #update" do
    let(:podcast) { create(:podcast) }

    context "when user is authenticated" do
      before do
        sign_in user
      end

      it "updates the podcast" do
        put api_podcast_path(podcast), params: { id: podcast.id, podcast: { title: "Updated Podcast" } }

        expect(response).to be_successful
        expect(JSON.parse(response.body)["title"]).to eq("Updated Podcast")
      end

      it "returns unprocessable entity for invalid attributes" do
        put api_podcast_path(podcast), params: { id: podcast.id, podcast: { title: "" } }

        expect(response).to be_unprocessable
        expect(JSON.parse(response.body)).to include("title")
      end
    end

    context "when user is not authenticated" do
      it "does not update the podcast" do
        put api_podcast_path(podcast), params: { id: podcast.id, podcast: { title: "Updated Podcast" } }

        expect(response).to be_unauthorized
      end
    end
  end

  describe "DELETE #destroy" do
    let(:podcast) { create(:podcast) }

    context "when user is authenticated" do
      before do
        sign_in user
      end

      it "destroys the podcast" do
        delete api_podcast_path(podcast)

        expect(response).to be_no_content
        expect(Podcast.exists?(podcast.id)).to be_falsey
      end

      it "returns unprocessable entity if podcast cannot be destroyed" do
        allow_any_instance_of(Podcast).to receive(:destroy).and_return(false)

        delete api_podcast_path(podcast)

        expect(response).to be_unprocessable
      end
    end

    context "when user is not authenticated" do
      it "does not destroy the podcast" do
        delete api_podcast_path(podcast)

        expect(response).to be_unauthorized
      end
    end
  end
end
