class DaysController < ApplicationController
  def show
    day = Day.find(params[:id])
    render json: day.as_json(include: :activities)
  end
end
