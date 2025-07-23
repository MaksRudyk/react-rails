require "rails_helper"

RSpec.describe User, type: :model do
  subject { create(:user) }

  describe "associations" do
    it { should have_many(:podcasts).dependent(:nullify) }
  end
end
