require 'rails_helper'

RSpec.describe Authentication::JsonWebToken do
  let(:payload) { { user_id: 1 } }

  describe '.encode' do
    it 'gera um token JWT em formato string' do
      token = described_class.encode(payload)
      expect(token).to be_a(String)
    end
  end

  describe '.decode' do
    it 'decodifica um token válido e recupera o payload' do
      token = described_class.encode(payload)
      decoded = described_class.decode(token)
      expect(decoded[:user_id]).to eq(1)
    end

    it 'retorna nil se o token estiver expirado' do
      token = described_class.encode(payload, 1.second.ago)
      sleep 1.1
      decoded = described_class.decode(token)
      expect(decoded).to be_nil
    end

    it 'retorna nil se o token for inválido' do
      decoded = described_class.decode('token_invalido')
      expect(decoded).to be_nil
    end
  end
end
