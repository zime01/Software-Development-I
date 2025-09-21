import { configureStore } from "@reduxjs/toolkit";
import hotelReducer from "../src/hotels/hotelSlice";
import hotelRoomReducer from "../src/hotels/hotelRoomSlice";
import datesReducer from "../src/hotels/datesSlice";
import userIDReducer from "../src/hotels/userIDSlice";

const store = configureStore({
  reducer: {
    hotel: hotelReducer,
    hotelRoom: hotelRoomReducer,
    dates: datesReducer,
    userID: userIDReducer,
  },
});

export default store;
