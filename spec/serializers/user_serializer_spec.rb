require "rails_helper"

RSpec.describe UserSerializer, type: :serializer do
  let(:user) { create(:user) }
  let(:serializer) { UserSerializer.new(user) }
  let(:serialized_data) { JSON.parse(serializer.to_json) }

  describe "serialized attributes" do
    it "includes the expected attributes" do
      expect(serialized_data.keys).to contain_exactly("id", "email", "name")
    end

    it "serializes the id" do
      expect(serialized_data["id"]).to eq(user.id)
    end

    it "serializes the email" do
      expect(serialized_data["email"]).to eq(user.email)
    end

    it "serializes the name" do
      expect(serialized_data["name"]).to eq(user.name)
    end
  end

  describe "data types" do
    it "returns id as integer" do
      expect(serialized_data["id"]).to be_a(Integer)
    end

    it "returns email as string" do
      expect(serialized_data["email"]).to be_a(String)
    end

    it "returns name as string" do
      expect(serialized_data["name"]).to be_a(String)
    end
  end
end
