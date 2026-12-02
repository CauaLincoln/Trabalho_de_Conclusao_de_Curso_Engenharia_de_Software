import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Activity {
  id: number;
  day_id: number;
  title: string;
  description?: string;
  location_name?: string;
  latitude?: number;
  longitude?: number;
  start_time?: string;
  end_time?: string;
}

interface Day {
  id: number;
  day_number: number;
  date: string;
  activities?: Activity[];
}

interface Trip {
  id: number;
  title: string;
  start_date: string;
  end_date: string;
  days?: Day[];
}

interface TripState {
  activeTrip: Trip | null;
  days: Day[];
  selectedDayId: number | null;
  currentDayDetails: Day | null;
  loading: boolean;
  error: string | null;
}

const initialState: TripState = {
  activeTrip: null,
  days: [],
  selectedDayId: null,
  currentDayDetails: null,
  loading: false,
  error: null,
};

const tripSlice = createSlice({
  name: "trip",
  initialState,
  reducers: {
    fetchTripStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchTripSuccess: (state, action: PayloadAction<Trip>) => {
      state.loading = false;
      state.activeTrip = action.payload;
      state.days = action.payload.days || [];
      if (state.days.length > 0 && !state.selectedDayId) {
        state.selectedDayId = state.days[0].id;
      }
    },
    fetchTripFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    selectDay: (state, action: PayloadAction<number>) => {
      state.selectedDayId = action.payload;
    },
    fetchDayDetailsSuccess: (state, action: PayloadAction<Day>) => {
      state.currentDayDetails = action.payload;
    },
    addActivitySuccess: (state, action: PayloadAction<Activity>) => {
      if (state.currentDayDetails && state.currentDayDetails.id === action.payload.day_id) {
        if (!state.currentDayDetails.activities) {
          state.currentDayDetails.activities = [];
        }
        state.currentDayDetails.activities.push(action.payload);
      }
    },
  },
});

export const {
  fetchTripStart,
  fetchTripSuccess,
  fetchTripFailure,
  selectDay,
  fetchDayDetailsSuccess,
  addActivitySuccess,
} = tripSlice.actions;

export default tripSlice.reducer;
export type { Trip, Day, Activity };
