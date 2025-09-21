import { createSlice } from "@reduxjs/toolkit";

const hotelSlice = createSlice({
  name: "hotel",
  initialState: { selectedHotel: null },
  reducers: {
    setSelectedHotel(state, action) {
      state.selectedHotel = action.payload;
    },
  },
});

export const { setSelectedHotel } = hotelSlice.actions;
export default hotelSlice.reducer;
