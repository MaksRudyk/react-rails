require "rails_helper"

RSpec.describe Mutations::CreatePodcast do
  let(:user) { create(:user) }
  let(:valid_token) { JWT.encode(
    { user_id: user.id, exp: 24.hours.from_now.to_i },
    Rails.application.secret_key_base
  )}
  let(:query) do
    <<~GRAPHQL
      mutation($input: CreatePodcastInput!) {
        createPodcast(input: $input) {
          podcast {
            id
            title
            description
          }
          errors
        }
      }
    GRAPHQL
  end
  let(:file_path) { file_fixture("factory_audio.mp3") }
  let(:uploaded_file) { ActionDispatch::Http::UploadedFile.new({
    tempfile: File.open(file_path),
    filename: "factory_audio.mp3",
    type: "audio/mpeg"
  })}
  let(:audio_file) {
    ApolloUploadServer::Wrappers::UploadedFile.new(uploaded_file)
  }
  let(:input) { { "input" => { "title" => "Test title", "description" => "Test description", "userId" => user.id, "audioFile" => audio_file } } }
  let(:mock_request) { double("request", cookies: { "jwt_token" => valid_token }) }

  def make_mutation
    ReactRailsSchema.execute(
      query,
      variables: input,
      context: { request: mock_request }
    )
  end

  describe ".resolve" do
    context "when the user is authenticated" do
      context "with valid attributes" do
        before do
          allow_any_instance_of(ActiveStorage::Attached::One).to receive(:attach).and_return(true)
        end

        it "creates a new podcast with audio file" do
          expect do
            make_mutation
          end.to change { Podcast.count }.by(1)
        end
      end

      context "with invalid attributes" do
        let(:input) { { "input" => { "title" => "", "description" => "", "userId" => user.id, "audioFile" => audio_file } } }

        it "does not create a new podcast" do
          expect do
            make_mutation
          end.not_to change { Podcast.count }
        end

        it "returns errors" do
          expect(make_mutation.dig("data", "createPodcast", "errors")).to include("Title can't be blank", "Description can't be blank")
        end
      end
    end
  end

end
