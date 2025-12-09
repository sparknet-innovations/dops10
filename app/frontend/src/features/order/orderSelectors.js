

import { createSelector } from '@reduxjs/toolkit';

const selectOrderState = (state) => state.order;

// Selects the full order details object (which includes the MongoDB _id)
export const selectOrderDetails = createSelector(
  [selectOrderState],
  (order) => order.orderDetails
);

// Convenience selector to get just the order ID
export const selectOrderId = createSelector(
    [selectOrderState],
    (order) => order.orderId
);

