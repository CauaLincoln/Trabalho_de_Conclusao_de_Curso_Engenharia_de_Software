import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import tripReducer from "./tripSlice";
import budgetReducer from "./budgetSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    trip: tripReducer,
    budget: budgetReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
