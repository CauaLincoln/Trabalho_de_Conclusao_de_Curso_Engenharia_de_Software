class Trip < ApplicationRecord
  has_many :days, dependent: :destroy
  has_many :documents, dependent: :destroy
  has_many :expenses, dependent: :destroy

  validates :title, presence: true
  validates :start_date, presence: true
  validates :end_date, presence: true
end
