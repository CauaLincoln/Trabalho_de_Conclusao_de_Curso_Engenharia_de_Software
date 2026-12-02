require 'rails_helper'

RSpec.describe Budgets::CalculateBalancesService do
  let!(:user_joao) { create(:user, name: 'João') }
  let!(:user_maria) { create(:user, name: 'Maria') }
  let!(:user_pedro) { create(:user, name: 'Pedro') }

  let(:trip) { Trips::CreateTripService.new(title: 'Canadá 30 Dias', start_date: Date.today, end_date: Date.today + 29.days).call.trip }
  let(:day) { trip.days.find_by(day_number: 1) }
  let(:activity) { create(:activity, day: day) }

  before do
    # João pagou 300 CAD (BRL 1500)
    create(:expense, user: user_joao, trip: trip, activity: activity, amount_cad: 300.0, amount_brl: 1500.0, category: 'Hospedagem')
    # Maria pagou 150 CAD (BRL 750)
    create(:expense, user: user_maria, trip: trip, activity: activity, amount_cad: 150.0, amount_brl: 750.0, category: 'Alimentação')
    # Pedro pagou 0 CAD (BRL 0)
  end

  describe '#call' do
    it 'calcula corretamente o total pago, a parte justa e o saldo de cada participante em CAD e BRL' do
      # Total CAD = 450. Parte justa (por pessoa) = 150.
      # João: Pago 300. Deve receber +150 CAD (BRL +750).
      # Maria: Paga 150. Saldo = 0 CAD (BRL 0).
      # Pedro: Pago 0. Deve pagar -150 CAD (BRL -750).

      service = described_class.new(trip)
      balances = service.call

      expect(balances[user_joao.id][:paid_cad]).to eq(300.0)
      expect(balances[user_joao.id][:paid_brl]).to eq(1500.0)
      expect(balances[user_joao.id][:balance_cad]).to eq(150.0)
      expect(balances[user_joao.id][:balance_brl]).to eq(750.0)

      expect(balances[user_maria.id][:paid_cad]).to eq(150.0)
      expect(balances[user_maria.id][:paid_brl]).to eq(750.0)
      expect(balances[user_maria.id][:balance_cad]).to eq(0.0)
      expect(balances[user_maria.id][:balance_brl]).to eq(0.0)

      expect(balances[user_pedro.id][:paid_cad]).to eq(0.0)
      expect(balances[user_pedro.id][:paid_brl]).to eq(0.0)
      expect(balances[user_pedro.id][:balance_cad]).to eq(-150.0)
      expect(balances[user_pedro.id][:balance_brl]).to eq(-750.0)
    end
  end
end
