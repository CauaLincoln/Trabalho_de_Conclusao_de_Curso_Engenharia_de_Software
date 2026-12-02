require 'rails_helper'

RSpec.describe 'Authentication API', type: :request do
  let!(:user) { create(:user, email: 'teste@exemplo.com', password: 'senha_segura', name: 'Cauã') }

  describe 'POST /auth/login' do
    context 'com credenciais válidas' do
      it 'retorna status 200 e o token JWT' do
        post '/auth/login', params: { email: 'teste@exemplo.com', password: 'senha_segura' }

        expect(response).to have_http_status(:ok)
        json = JSON.parse(response.body)
        expect(json['token']).to be_a(String)
        expect(json['user']['email']).to eq('teste@exemplo.com')
        expect(json['user']['name']).to eq('Cauã')
      end
    end

    context 'com credenciais inválidas' do
      it 'retorna status 401 para senha incorreta' do
        post '/auth/login', params: { email: 'teste@exemplo.com', password: 'senha_errada' }

        expect(response).to have_http_status(:unauthorized)
        json = JSON.parse(response.body)
        expect(json['error']).to eq('Credenciais inválidas')
      end

      it 'retorna status 401 para e-mail inexistente' do
        post '/auth/login', params: { email: 'inexistente@exemplo.com', password: 'senha_segura' }

        expect(response).to have_http_status(:unauthorized)
      end
    end
  end
end
