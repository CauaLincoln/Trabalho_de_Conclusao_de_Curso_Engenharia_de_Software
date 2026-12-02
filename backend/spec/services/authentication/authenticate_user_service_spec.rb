require 'rails_helper'

RSpec.describe Authentication::AuthenticateUserService do
  let!(:user) { create(:user, email: 'teste@exemplo.com', password: 'senha_segura', name: 'Cauã') }

  describe '#call' do
    context 'com credenciais válidas' do
      it 'retorna sucesso com o token e o usuário' do
        service = described_class.new('teste@exemplo.com', 'senha_segura')
        result = service.call

        expect(result.success?).to be true
        expect(result.user).to eq(user)
        expect(result.token).to be_a(String)
      end
    end

    context 'com credenciais inválidas' do
      it 'retorna falha com erro de senha incorreta' do
        service = described_class.new('teste@exemplo.com', 'senha_errada')
        result = service.call

        expect(result.success?).to be false
        expect(result.error).to eq('Credenciais inválidas')
        expect(result.token).to be_nil
      end

      it 'retorna falha se o usuário não existir' do
        service = described_class.new('inexistente@exemplo.com', 'senha_segura')
        result = service.call

        expect(result.success?).to be false
        expect(result.error).to eq('Credenciais inválidas')
        expect(result.token).to be_nil
      end
    end
  end
end
