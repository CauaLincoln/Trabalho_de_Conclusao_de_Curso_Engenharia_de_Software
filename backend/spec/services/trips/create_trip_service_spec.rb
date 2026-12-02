require 'rails_helper'

RSpec.describe Trips::CreateTripService do
  let(:start_date) { Date.new(2026, 8, 1) }
  let(:params) do
    {
      title: 'Minha Viagem ao Canadá 🇨🇦',
      start_date: start_date,
      end_date: start_date + 29.days
    }
  end

  describe '#call' do
    it 'cria uma Trip e gera automaticamente os 30 registros de Days correspondentes' do
      service = described_class.new(params)
      result = service.call

      expect(result.success?).to be true
      expect(result.trip).to be_persisted
      expect(result.trip.days.count).to eq(30)

      first_day = result.trip.days.order(:day_number).first
      expect(first_day.day_number).to eq(1)
      expect(first_day.date).to eq(start_date)

      last_day = result.trip.days.order(:day_number).last
      expect(last_day.day_number).to eq(30)
      expect(last_day.date).to eq(start_date + 29.days)
    end

    it 'retorna falha se os parâmetros da Trip forem inválidos' do
      service = described_class.new(params.merge(title: ''))
      result = service.call

      expect(result.success?).to be false
      expect(result.trip).not_to be_persisted
      expect(result.error).to include("Title não pode ficar em branco")
    end
  end
end
