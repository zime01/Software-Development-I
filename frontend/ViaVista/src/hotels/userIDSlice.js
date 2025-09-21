import { createSlice } from "@reduxjs/toolkit";

const userIDSlice = createSlice({
  name: "userID",
  initialState: { selectedUserID: null },
  reducers: {
    setSelectedUserID(state, action) {
      state.selectedUserID = action.payload;
    },
  },
});

export const { setSelectedUserID } = userIDSlice.actions;
export default userIDSlice.reducer;
