require "rails_helper"

RSpec.describe Users::SessionsController, type: :request do
  let(:user) { create(:user) }

  describe "POST #create" do
    context "with valid credentials" do
      it "logs the user in" do
        post new_user_session_path, params: { user: { email: user.email, password: user.password } }

        expect(response).to be_successful
        expect(JSON.parse(response.body)["status"]["message"]).to eq("Logged in successfully.")
      end
    end

    context "with invalid credentials" do
      it "returns unauthorized status" do
        post new_user_session_path, params: { user: { email: user.email, password: "wrongpassword" } }

        expect(response).to be_unauthorized
        expect(JSON.parse(response.body)["status"]["message"]).to eq("Invalid email or password")
      end
    end
  end

  describe "DELETE #destroy" do
    context "when user is authenticated" do
      before do
        sign_in user
      end

      it "logs the user out" do
        delete destroy_user_session_path

        expect(response).to be_successful
        expect(JSON.parse(response.body)["message"]).to eq("Logged out successfully.")
      end
    end

    context "when user is not authenticated" do
      it "returns unauthorized status" do
        delete destroy_user_session_path

        expect(response).to be_unauthorized
        expect(JSON.parse(response.body)["message"]).to eq("Couldn't find an active session.")
      end
    end

    context "when JWT throw an error" do
      before do
        sign_in user

        allow(JWT).to receive(:decode).and_raise(JWT::DecodeError)
      end

      it "returns unauthorized status" do
        delete destroy_user_session_path

        expect(response).to be_unauthorized
        expect(JSON.parse(response.body)["message"]).to eq("Invalid session.")
      end
    end
  end
end
