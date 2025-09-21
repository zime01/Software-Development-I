import { createSlice } from "@reduxjs/toolkit";

const hotelRoomSlice = createSlice({
  name: "hotelRoom",
  initialState: { selectedRoom: null },
  reducers: {
    setSelectedRoom(state, action) {
      state.selectedRoom = action.payload;
    },
  },
});

export const { setSelectedRoom } = hotelRoomSlice.actions;
export default hotelRoomSlice.reducer;
