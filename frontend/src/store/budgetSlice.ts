import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserBalance {
  name: string;
  paid_cad: number;
  paid_brl: number;
  balance_cad: number;
  balance_brl: number;
}

interface BudgetState {
  balances: Record<string, UserBalance> | null;
  loading: boolean;
  error: string | null;
}

const initialState: BudgetState = {
  balances: null,
  loading: false,
  error: null,
};

const budgetSlice = createSlice({
  name: "budget",
  initialState,
  reducers: {
    fetchBudgetStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchBudgetSuccess: (state, action: PayloadAction<Record<string, UserBalance>>) => {
      state.loading = false;
      state.balances = action.payload;
    },
    fetchBudgetFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { fetchBudgetStart, fetchBudgetSuccess, fetchBudgetFailure } = budgetSlice.actions;
export default budgetSlice.reducer;
export type { UserBalance };
