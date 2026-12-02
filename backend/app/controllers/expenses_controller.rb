class ExpensesController < ApplicationController
  def create
    expense = Expense.new(expense_params)

    if expense.save
      render json: expense, status: :created
    else
      render json: { errors: expense.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  def expense_params
    params.require(:expense).permit(:user_id, :trip_id, :activity_id, :amount_cad, :amount_brl, :category)
  end
end
