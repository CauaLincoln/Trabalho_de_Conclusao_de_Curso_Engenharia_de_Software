require 'rails_helper'

RSpec.describe 'Documents API', type: :request do
  let(:user) { create(:user) }
  let(:auth_headers) { { 'Authorization' => "Bearer #{Authentication::JsonWebToken.encode(user_id: user.id)}" } }
  let(:trip) { Trips::CreateTripService.new(title: 'Canadá 30 Dias', start_date: Date.today, end_date: Date.today + 29.days).call.trip }

  describe 'POST /documents' do
    it 'cria um documento para uma viagem e retorna status 201' do
      post '/documents', headers: auth_headers, params: {
        document: {
          trip_id: trip.id,
          file_name: 'passagem.pdf',
          file_url: '/uploads/passagem.pdf',
          doc_type: 'Passagem'
        }
      }

      expect(response).to have_http_status(:created)
      json = JSON.parse(response.body)
      expect(json['file_name']).to eq('passagem.pdf')
      expect(json['doc_type']).to eq('Passagem')
    end
  end

  describe 'GET /trips/:id/documents' do
    before do
      create(:document, trip: trip, file_name: 'hotel.pdf', file_url: '/uploads/hotel.pdf', doc_type: 'Hospedagem')
    end

    it 'retorna a lista de documentos da viagem' do
      get "/trips/#{trip.id}/documents", headers: auth_headers

      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)
      expect(json.count).to eq(1)
      expect(json.first['file_name']).to eq('hotel.pdf')
    end
  end
end
