require 'rails_helper'

RSpec.describe Expense, type: :model do
  describe 'associations' do
    it { should belong_to(:user) }
    it { should belong_to(:trip) }
    it { should belong_to(:activity).optional }
  end

  describe 'validations' do
    it { should validate_presence_of(:category) }
    it { should validate_presence_of(:amount_cad) }
    it { should validate_presence_of(:amount_brl) }
    it { should validate_numericality_of(:amount_cad).is_greater_than_or_equal_to(0) }
    it { should validate_numericality_of(:amount_brl).is_greater_than_or_equal_to(0) }
  end
end
