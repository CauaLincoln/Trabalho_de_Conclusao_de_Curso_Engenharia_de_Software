class CreateActivities < ActiveRecord::Migration[8.1]
  def change
    create_table :activities do |t|
      t.references :day, null: false, foreign_key: true
      t.string :title
      t.text :description
      t.string :location_name
      t.decimal :latitude
      t.decimal :longitude
      t.time :start_time
      t.time :end_time

      t.timestamps
    end
  end
end
