# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[8.1].define(version: 2026_07_03_211809) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "pg_catalog.plpgsql"

  create_table "activities", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.bigint "day_id", null: false
    t.text "description"
    t.time "end_time"
    t.decimal "latitude"
    t.string "location_name"
    t.decimal "longitude"
    t.time "start_time"
    t.string "title"
    t.datetime "updated_at", null: false
    t.index ["day_id"], name: "index_activities_on_day_id"
  end

  create_table "days", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.date "date"
    t.integer "day_number"
    t.bigint "trip_id", null: false
    t.datetime "updated_at", null: false
    t.index ["trip_id"], name: "index_days_on_trip_id"
  end

  create_table "documents", force: :cascade do |t|
    t.bigint "activity_id"
    t.datetime "created_at", null: false
    t.string "doc_type"
    t.string "file_name"
    t.string "file_url"
    t.bigint "trip_id", null: false
    t.datetime "updated_at", null: false
    t.index ["activity_id"], name: "index_documents_on_activity_id"
    t.index ["trip_id"], name: "index_documents_on_trip_id"
  end

  create_table "expenses", force: :cascade do |t|
    t.bigint "activity_id"
    t.decimal "amount_brl"
    t.decimal "amount_cad"
    t.string "category"
    t.datetime "created_at", null: false
    t.bigint "trip_id", null: false
    t.datetime "updated_at", null: false
    t.bigint "user_id", null: false
    t.index ["activity_id"], name: "index_expenses_on_activity_id"
    t.index ["trip_id"], name: "index_expenses_on_trip_id"
    t.index ["user_id"], name: "index_expenses_on_user_id"
  end

  create_table "trips", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.date "end_date"
    t.date "start_date"
    t.string "title"
    t.datetime "updated_at", null: false
  end

  create_table "users", force: :cascade do |t|
    t.datetime "created_at", null: false
    t.string "email"
    t.string "name"
    t.string "password_digest"
    t.datetime "updated_at", null: false
  end

  add_foreign_key "activities", "days"
  add_foreign_key "days", "trips"
  add_foreign_key "documents", "activities"
  add_foreign_key "documents", "trips"
  add_foreign_key "expenses", "activities"
  add_foreign_key "expenses", "trips"
  add_foreign_key "expenses", "users"
end
