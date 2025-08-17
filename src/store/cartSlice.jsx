// store/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    visible: false, // cart hidden by default
  },
  reducers: {
    toggleCart(state) {
      state.visible = !state.visible; // toggle
    },
  },
});

export const { toggleCart } = cartSlice.actions;
export default cartSlice.reducer;
