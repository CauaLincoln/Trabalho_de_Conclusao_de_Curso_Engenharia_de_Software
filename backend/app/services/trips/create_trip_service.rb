module Trips
  class CreateTripService
    Result = Struct.new(:success?, :trip, :error)

    def initialize(params)
      @params = params
    end

    def call
      trip = Trip.new(@params)

      ActiveRecord::Base.transaction do
        if trip.save
          start_date = trip.start_date
          (1..30).each do |day_num|
            trip.days.create!(
              day_number: day_num,
              date: start_date + (day_num - 1).days
            )
          end
          Result.new(true, trip, nil)
        else
          Result.new(false, trip, trip.errors.full_messages.join(", "))
        end
      end
    rescue ActiveRecord::RecordInvalid => e
      Result.new(false, trip, e.message)
    end
  end
end
