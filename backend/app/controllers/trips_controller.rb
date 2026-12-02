class TripsController < ApplicationController
  def show
    trip = Trip.find(params[:id])
    render json: trip.as_json(include: { days: { only: [ :id, :day_number, :date ] } })
  end

  def budget
    trip = Trip.find(params[:id])
    balances = Budgets::CalculateBalancesService.new(trip).call
    render json: balances
  end

  def documents
    trip = Trip.find(params[:id])
    render json: trip.documents
  end

  def create
    result = Trips::CreateTripService.new(trip_params).call

    if result.success?
      render json: result.trip.as_json(include: :days), status: :created
    else
      render json: { error: result.error }, status: :unprocessable_entity
    end
  end

  private

  def trip_params
    params.require(:trip).permit(:title, :start_date, :end_date)
  end
end
