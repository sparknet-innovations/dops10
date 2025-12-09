import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // Store the full order object returned by the backend
  orderDetails: null, 
  orderId: null, // Convenience field for quick check
};

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    // This payload is the savedOrder object from the backend
    placeOrder: (state, action) => {
      state.orderDetails = action.payload;
      state.orderId = action.payload ? action.payload._id : null;
    },
  },
});

export const { placeOrder } = orderSlice.actions;

export const selectOrder = (state) => state.order.orderDetails;

export default orderSlice.reducer;