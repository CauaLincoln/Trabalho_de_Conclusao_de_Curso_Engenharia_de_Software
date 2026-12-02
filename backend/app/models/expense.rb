class Expense < ApplicationRecord
  belongs_to :user
  belongs_to :trip
  belongs_to :activity, optional: true

  validates :category, presence: true
  validates :amount_cad, presence: true, numericality: { greater_than_or_equal_to: 0 }
  validates :amount_brl, presence: true, numericality: { greater_than_or_equal_to: 0 }
end
