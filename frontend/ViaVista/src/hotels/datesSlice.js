import { createSlice } from "@reduxjs/toolkit";

const datesSlice = createSlice({
  name: "dates",
  initialState: { checkIn: null, checkOut: null },
  reducers: {
    setCheckIn(state, action) {
      state.checkIn = action.payload;
    },
    setCheckOut(state, action) {
      state.checkOut = action.payload;
    },
  },
});
export const { setCheckIn, setCheckOut } = datesSlice.actions;
export default datesSlice.reducer;
