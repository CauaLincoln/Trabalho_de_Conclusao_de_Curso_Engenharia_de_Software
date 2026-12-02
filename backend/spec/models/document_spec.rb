require 'rails_helper'

RSpec.describe Document, type: :model do
  describe 'associations' do
    it { should belong_to(:trip) }
    it { should belong_to(:activity).optional }
  end

  describe 'validations' do
    it { should validate_presence_of(:file_name) }
    it { should validate_presence_of(:file_url) }
    it { should validate_presence_of(:doc_type) }
  end
end
