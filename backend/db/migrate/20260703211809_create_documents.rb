class CreateDocuments < ActiveRecord::Migration[8.1]
  def change
    create_table :documents do |t|
      t.references :trip, null: false, foreign_key: true
      t.references :activity, null: true, foreign_key: true
      t.string :file_name
      t.string :file_url
      t.string :doc_type

      t.timestamps
    end
  end
end
