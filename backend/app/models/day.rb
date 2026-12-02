class Day < ApplicationRecord
  belongs_to :trip
  has_many :activities, dependent: :destroy

  validates :day_number, presence: true, numericality: { only_integer: true, greater_than_or_equal_to: 1 }
  validates :date, presence: true
end
