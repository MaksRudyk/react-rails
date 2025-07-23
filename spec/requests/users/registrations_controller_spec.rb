require "rails_helper"

RSpec.describe Users::RegistrationsController, type: :request do
  let(:user) { create(:user) }

  describe "POST #create" do
    context "with valid parameters" do
      it "creates a new user" do
        post user_registration_path, params: { user: { email: "newuser@example.com", password: "password", password_confirmation: "password" } }

        expect(response).to be_successful
        expect(JSON.parse(response.body)["status"]["message"]).to eq("Signed up and logged in successfully.")
      end
    end

    context "with invalid parameters" do
      it "returns unprocessable entity status" do
        post user_registration_path, params: { user: { email: "invalidemail", password: "short", password_confirmation: "mismatch" } }

        expect(response).to be_unprocessable
        expect(JSON.parse(response.body)["status"]["message"]).to include("User couldn't be created successfully.")
      end
    end
  end
end
