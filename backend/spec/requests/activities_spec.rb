require 'rails_helper'

RSpec.describe 'Activities API', type: :request do
  let(:user) { create(:user) }
  let(:auth_headers) { { 'Authorization' => "Bearer #{Authentication::JsonWebToken.encode(user_id: user.id)}" } }
  let(:trip) { Trips::CreateTripService.new(title: 'Canadá 30 Dias', start_date: Date.today, end_date: Date.today + 29.days).call.trip }
  let(:day) { trip.days.find_by(day_number: 1) }

  describe 'POST /activities' do
    it 'cria uma atividade para o dia da viagem e retorna status 201' do
      post '/activities', headers: auth_headers, params: {
        activity: {
          day_id: day.id,
          title: 'Visita à CN Tower',
          location_name: 'Toronto',
          latitude: 43.6426,
          longitude: -79.3871
        }
      }

      expect(response).to have_http_status(:created)
      json = JSON.parse(response.body)
      expect(json['title']).to eq('Visita à CN Tower')
      expect(json['location_name']).to eq('Toronto')
    end
  end
end
