class ActivitiesController < ApplicationController
  def create
    activity = Activity.new(activity_params)

    if activity.save
      render json: activity, status: :created
    else
      render json: { errors: activity.errors.full_messages }, status: :unprocessable_entity
    end
  end
  def destroy
    activity = Activity.find(params[:id])
    activity.destroy
    head :no_content
  end
  private

  def activity_params
    params.require(:activity).permit(:day_id, :title, :description, :location_name, :latitude, :longitude, :start_time, :end_time)
  end
end
