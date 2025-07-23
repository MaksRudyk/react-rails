require "rails_helper"

RSpec.describe Api::AuthController, type: :request do
  let(:user) { create(:user) }

  describe "GET #status" do
    context "when user is authenticated" do
      before do
        sign_in user
      end

      it "returns authenticated status and user info" do
        get api_auth_status_path

        expect(response).to be_successful
        expect(JSON.parse(response.body)["authenticated"]).to be true
        expect(JSON.parse(response.body)["user"]["name"]).to eq(user.name)
        expect(JSON.parse(response.body)["user"]["email"]).to eq(user.email)
      end
    end

    context "when user is not authenticated" do
      it "returns unauthenticated status" do
        get api_auth_status_path

        expect(response).to be_successful
        expect(JSON.parse(response.body)["authenticated"]).to be false
        expect(JSON.parse(response.body)["user"]).to be_nil
      end
    end
  end
end
