require "rails_helper"

RSpec.describe JwtAuth, type: :concern do
  let(:dummy_class) do
    Class.new do
      include JwtAuth

      attr_accessor :request

      def initialize(request = nil)
        @request = request
      end
    end
  end

  let(:user) { create(:user) }
  let(:request_mock) { double('request') }
  let(:dummy_instance) { dummy_class.new(request_mock) }
  let(:token) do
    JWT.encode(
      { user_id: user.id, exp: 24.hours.from_now.to_i },
      Rails.application.secret_key_base
    )
  end

  describe "#jwt_authenticated?" do
    context "with valid JWT token in cookies" do
      it "returns true" do
        allow(request_mock).to receive(:cookies).and_return({ "jwt_token" => token })

        expect(dummy_instance.jwt_authenticated?).to be true
      end
    end

    context "with invalid JWT token" do
      it "returns false" do
        allow(request_mock).to receive(:cookies).and_return({ "jwt_token" => "invalid_token" })

        expect(dummy_instance.jwt_authenticated?).to be false
      end
    end
  end

  describe "#current_jwt_user" do
    context "with valid JWT token in cookies" do
      it "returns the current user" do
        allow(request_mock).to receive(:cookies).and_return({ "jwt_token" => token })

        expect(dummy_instance.current_jwt_user).to eq(user)
      end
    end

    context "with invalid JWT token" do
      it "returns nil" do
        allow(request_mock).to receive(:cookies).and_return({ "jwt_token" => "invalid_token" })

        expect(dummy_instance.current_jwt_user).to be_nil
      end
    end
  end
end
