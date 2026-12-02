module Budgets
  class CalculateBalancesService
    def initialize(trip)
      @trip = trip
    end

    def call
      users = User.all
      balances = users.each_with_object({}) do |u, h|
        h[u.id] = {
          name: u.name,
          paid_cad: 0.0,
          paid_brl: 0.0,
          balance_cad: 0.0,
          balance_brl: 0.0
        }
      end

      expenses = Expense.where(trip_id: @trip.id)
      total_cad = 0.0
      total_brl = 0.0

      expenses.each do |e|
        next unless balances[e.user_id] # Prevenir erros caso o usuário não esteja na lista
        balances[e.user_id][:paid_cad] += e.amount_cad.to_f
        balances[e.user_id][:paid_brl] += e.amount_brl.to_f
        total_cad += e.amount_cad.to_f
        total_brl += e.amount_brl.to_f
      end

      user_count = users.count > 0 ? users.count.to_f : 1.0
      share_cad = total_cad / user_count
      share_brl = total_brl / user_count

      balances.each do |_, data|
        data[:balance_cad] = (data[:paid_cad] - share_cad).round(2)
        data[:balance_brl] = (data[:paid_brl] - share_brl).round(2)
        data[:paid_cad] = data[:paid_cad].round(2)
        data[:paid_brl] = data[:paid_brl].round(2)
      end

      balances
    end
  end
end
