import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import notificationReducer from "./ui-slice";

const store = configureStore({
  reducer: {
    cart: cartReducer,
    ui: notificationReducer,
  },
});

export default store;
