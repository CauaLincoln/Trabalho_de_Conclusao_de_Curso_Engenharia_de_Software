class Activity < ApplicationRecord
  belongs_to :day
  has_many :documents, dependent: :nullify

  validates :title, presence: true
end
