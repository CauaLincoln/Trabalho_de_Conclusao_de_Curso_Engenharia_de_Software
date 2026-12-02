class CreateExpenses < ActiveRecord::Migration[8.1]
  def change
    create_table :expenses do |t|
      t.references :user, null: false, foreign_key: true
      t.references :trip, null: false, foreign_key: true
      t.references :activity, null: true, foreign_key: true
      t.decimal :amount_cad
      t.decimal :amount_brl
      t.string :category

      t.timestamps
    end
  end
end
