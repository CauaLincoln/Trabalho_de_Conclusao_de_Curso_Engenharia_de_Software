# Gerenciador de Viagem — Canadá 30 Dias (TCC Engenharia de Software)

Aplicação web progressiva (PWA) construída sobre arquitetura cliente-servidor desacoplada para gestão colaborativa de itinerários diários, orçamento compartilhado multi-moeda (**CAD / BRL**), documentos de reserva e mapas interativos no contexto de um intercâmbio internacional de 30 dias no Canadá.

> **Trabalho de Conclusão de Curso (TCC)** — Bacharelado em Engenharia de Software (Universidade Santo Amaro – UNISA)  
> **Autor:** Cauã Azevedo Lincoln  
> **Orientadora:** Prof.(a) Amanda da Silva Ferreira  
> **Artigo Científico (PDF — Padrão ABNT/UNISA):** [TCC_Artigo_Cientifico_UNISA_Caua_Lincoln.pdf](tcc/artigo/TCC_Artigo_Cientifico_UNISA_Caua_Lincoln.pdf)

---

## Capturas de Tela (UI/UX)

| Autenticação (JWT) | Itinerário 30 Dias, Clima e Mapa (Leaflet) |
| :---: | :---: |
| ![Tela de Login](tcc/evidencias/screenshots/01_login.png) | ![Itinerário e Mapa](tcc/evidencias/screenshots/02_itinerario_mapa.png) |

| Orçamento Multi-Moeda (CAD / BRL) | Documentos da Viagem |
| :---: | :---: |
| ![Orçamento Multi-Moeda](tcc/evidencias/screenshots/03_orcamento_multimoeda.png) | ![Documentos da Viagem](tcc/evidencias/screenshots/04_documentos.png) |

---

## Arquitetura e Tecnologias

- **Backend (`backend/`):** Ruby 3.3.11, Ruby on Rails 8.1.3 (API Mode), PostgreSQL 16, autenticação *stateless* via JWT + bcrypt, ActiveStorage, serviços de domínio sob princípios SOLID, suíte automatizada RSpec (`48/48` testes), RuboCop (`0` ofensas) e Brakeman (`0` alertas de segurança).
- **Frontend (`frontend/`):** Next.js 16.2.10 (App Router), React 19.2.4, TypeScript estrito, Tailwind CSS v4, Redux Toolkit (`authSlice`, `tripSlice`, `budgetSlice`), Leaflet / OpenStreetMap, Service Worker PWA e *quality gates* automatizados no ESLint 9.

---

## Como Executar Localmente

### 1. Banco de Dados (PostgreSQL 16)
Certifique-se de ter o PostgreSQL escutando na porta `5432` (ou inicie sua instância local).

### 2. Backend (Rails 8.1 API — porta `3002`)
```powershell
cd backend
bundle install
bin/rails db:prepare
bin/rails db:seed
bin/rails server -p 3002
```
A API ficará disponível em `http://127.0.0.1:3002`.

### 3. Frontend (Next.js 16 PWA — porta `3000`)
```powershell
cd frontend
npm install
npx next dev --webpack
```
A aplicação ficará disponível em `http://localhost:3000`.

---

## Verificações de Qualidade e Testes

### Backend (`backend/`)
```powershell
bundle exec rubocop   # Estilo e convenções Rails
bundle exec rspec     # Suíte automatizada (Models, Services e Requests)
bundle exec brakeman  # Análise estática de segurança
```

### Frontend (`frontend/`)
```powershell
npm run check:types   # Verificação estática TypeScript (tsc --noEmit)
npm run check:gates   # Quality gates (teto de 350 linhas) + ESLint 9
```
