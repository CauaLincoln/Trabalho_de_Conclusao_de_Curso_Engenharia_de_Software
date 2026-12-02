# Criar os 3 usuários permitidos para planejamento da viagem
User.find_or_create_by!(email: 'joao@viagem.com') do |user|
  user.name = 'João'
  user.password = 'canada2026'
end

User.find_or_create_by!(email: 'maria@viagem.com') do |user|
  user.name = 'Maria'
  user.password = 'canada2026'
end

User.find_or_create_by!(email: 'pedro@viagem.com') do |user|
  user.name = 'Pedro'
  user.password = 'canada2026'
end

puts "Database seeded: 3 usuários criados com sucesso!"
