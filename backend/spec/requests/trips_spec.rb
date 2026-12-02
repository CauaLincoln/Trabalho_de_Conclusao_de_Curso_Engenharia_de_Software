require 'rails_helper'

RSpec.describe 'Trips API', type: :request do
  let(:user) { create(:user) }
  let(:auth_headers) { { 'Authorization' => "Bearer #{Authentication::JsonWebToken.encode(user_id: user.id)}" } }
  let!(:trip) { Trips::CreateTripService.new(title: 'Canadá 30 Dias', start_date: Date.today, end_date: Date.today + 29.days).call.trip }
  let(:day) { trip.days.find_by(day_number: 1) }

  describe 'GET /trips/:id' do
    it 'retorna os detalhes da viagem e os 30 dias ordenados' do
      get "/trips/#{trip.id}", headers: auth_headers

      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json['id']).to eq(trip.id)
      expect(json['title']).to eq('Canadá 30 Dias')
      expect(json['days'].count).to eq(30)
      expect(json['days'].first['day_number']).to eq(1)
    end
  end

  describe 'GET /days/:id' do
    let!(:activity) { create(:activity, day: day, title: 'Visita à CN Tower') }

    it 'retorna o dia com suas atividades' do
      get "/days/#{day.id}", headers: auth_headers

      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json['id']).to eq(day.id)
      expect(json['activities'].count).to eq(1)
      expect(json['activities'].first['title']).to eq('Visita à CN Tower')
    end
  end
end
