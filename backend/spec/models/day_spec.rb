require 'rails_helper'

RSpec.describe Day, type: :model do
  describe 'associations' do
    it { should belong_to(:trip) }
    it { should have_many(:activities).dependent(:destroy) }
  end

  describe 'validations' do
    it { should validate_presence_of(:day_number) }
    it { should validate_numericality_of(:day_number).only_integer.is_greater_than_or_equal_to(1) }
    it { should validate_presence_of(:date) }
  end
end
