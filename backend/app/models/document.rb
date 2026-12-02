class Document < ApplicationRecord
  belongs_to :trip
  belongs_to :activity, optional: true

  validates :file_name, presence: true
  validates :file_url, presence: true
  validates :doc_type, presence: true
end
