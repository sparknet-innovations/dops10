import { createSelector } from '@reduxjs/toolkit';

const selectCartState = (state) => state.cart;

export const selectCartItems = createSelector(
  [selectCartState],
  (cart) => cart.items
);

export const selectCartItemCount = createSelector(
  [selectCartItems],
  (items) => items.reduce((total, item) => total + item.quantity, 0)
);

export const selectCartSubtotal = createSelector(
  [selectCartItems],
  (items) => items.reduce((subtotal, item) => subtotal + item.price * item.quantity, 0)
);

// Define shipping cost logic
const SHIPPING_THRESHOLD = 500;
const SHIPPING_COST = 10;

export const selectShippingCost = createSelector(
  [selectCartSubtotal],
  (subtotal) => (subtotal > SHIPPING_THRESHOLD ? 0 : SHIPPING_COST)
);

export const selectCartTotal = createSelector(
  [selectCartSubtotal, selectShippingCost],
  (subtotal, shipping) => subtotal + shipping
);