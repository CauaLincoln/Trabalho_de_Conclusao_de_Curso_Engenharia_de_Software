require 'rails_helper'

RSpec.describe 'Budgets API', type: :request do
  let!(:user_joao) { create(:user, name: 'João') }
  let!(:user_maria) { create(:user, name: 'Maria') }
  let!(:user_pedro) { create(:user, name: 'Pedro') }
  let(:auth_headers) { { 'Authorization' => "Bearer #{Authentication::JsonWebToken.encode(user_id: user_joao.id)}" } }

  let(:trip) { Trips::CreateTripService.new(title: 'Canadá 30 Dias', start_date: Date.today, end_date: Date.today + 29.days).call.trip }
  let(:day) { trip.days.find_by(day_number: 1) }
  let(:activity) { create(:activity, day: day) }

  describe 'GET /trips/:id/budget' do
    before do
      create(:expense, user: user_joao, trip: trip, activity: activity, amount_cad: 150.0, amount_brl: 750.0, category: 'Alimentação')
    end

    it 'retorna os saldos e totais calculados para a viagem' do
      get "/trips/#{trip.id}/budget", headers: auth_headers

      expect(response).to have_http_status(:ok)
      json = JSON.parse(response.body)

      # João pagou 150 CAD, média de 50 CAD por pessoa.
      # Saldo do João deve ser +100 CAD (BRL +500).
      expect(json[user_joao.id.to_s]['paid_cad']).to eq(150.0)
      expect(json[user_joao.id.to_s]['balance_cad']).to eq(100.0)
      expect(json[user_joao.id.to_s]['balance_brl']).to eq(500.0)
    end
  end

  describe 'POST /expenses' do
    it 'cria uma despesa associada a uma atividade e usuário, retornando status 201' do
      post '/expenses', headers: auth_headers, params: {
        expense: {
          user_id: user_joao.id,
          trip_id: trip.id,
          activity_id: activity.id,
          amount_cad: 90.00,
          amount_brl: 450.00,
          category: 'Transporte'
        }
      }

      expect(response).to have_http_status(:created)
      json = JSON.parse(response.body)
      expect(json['category']).to eq('Transporte')
      expect(json['amount_cad'].to_f).to eq(90.00)
    end
  end
end
