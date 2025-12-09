import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Container, Typography, Grid, Box, Paper, Button, Divider, IconButton
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import DeleteIcon from '@mui/icons-material/Delete';
// import {
//   selectCartItems, selectCartSubtotal, selectShippingCost, selectCartTotal, removeItem, updateQuantity
// } from '../features/cart/cartSlice';
import QuantitySelector from '../components/QuantitySelector/QuantitySelector';
import { formatPrice } from '../utils/helpers';

import { removeItem, updateQuantity } from '../features/cart/cartSlice'; // Only actions from slice
import {
  selectCartItems, selectCartSubtotal, selectShippingCost, selectCartTotal // Selectors from separate file
} from '../features/cart/cartSelectors';

const CartPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);
  const shipping = useSelector(selectShippingCost);
  const total = useSelector(selectCartTotal);

  if (cartItems.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h4" color="text.secondary" gutterBottom>
          Your Shopping Cart is Empty
        </Typography>
        <Typography variant="body1" mb={3}>
          Looks like you haven't added anything to your cart yet.
        </Typography>
        <Button onClick={() => navigate('/shop')} variant="contained" color="primary" size="large">
          Start Shopping
        </Button>
      </Container>
    );
  }

  const handleUpdateQuantity = (id, quantity) => {
    dispatch(updateQuantity({ id, quantity }));
  };

  const handleRemoveItem = (id) => {
    dispatch(removeItem(id));
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" gutterBottom align="center">
        <ShoppingCartIcon fontSize="large" sx={{ mr: 1, verticalAlign: 'middle' }} />
        Your Cart
      </Typography>
      <Grid container spacing={4}>
        {/* Cart Items List */}
        <Grid item xs={12} md={8}>
          <Paper elevation={3} sx={{ p: 2 }}>
            {cartItems.map((item) => (
              <Box key={item.id} sx={{ display: 'flex', alignItems: 'center', py: 2, borderBottom: 1, borderColor: 'grey.200' }}>
                <Box
                  component="img"
                  src={item.imageUrl}
                  alt={item.name}
                  sx={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 1, mr: 2 }}
                />
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" component="div">
                    {item.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {formatPrice(item.price)} each
                  </Typography>
                </Box>
                <Box display="flex" alignItems="center" gap={2}>
                  <QuantitySelector
                    quantity={item.quantity}
                    onDecrease={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                    onIncrease={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                    onQuantityChange={(qty) => handleUpdateQuantity(item.id, qty)}
                  />
                  <Typography variant="subtitle1" sx={{ minWidth: 80, textAlign: 'right' }}>
                    {formatPrice(item.price * item.quantity)}
                  </Typography>
                  <IconButton onClick={() => handleRemoveItem(item.id)} color="error">
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </Box>
            ))}
          </Paper>
        </Grid>

        {/* Cart Summary */}
        <Grid item xs={12} md={4}>
          <Paper elevation={3} sx={{ p: 3, position: 'sticky', top: 20 }}>
            <Typography variant="h5" gutterBottom>
              Order Summary
            </Typography>
            <Divider sx={{ my: 2 }} />

            <Box display="flex" justifyContent="space-between" mb={1}>
              <Typography variant="body1">Subtotal:</Typography>
              <Typography variant="body1">{formatPrice(subtotal)}</Typography>
            </Box>
            <Box display="flex" justifyContent="space-between" mb={1}>
              <Typography variant="body1">Shipping:</Typography>
              <Typography variant="body1" color={shipping === 0 ? 'success.main' : 'inherit'}>
                {shipping === 0 ? 'FREE' : formatPrice(shipping)}
              </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box display="flex" justifyContent="space-between" mb={3}>
              <Typography variant="h6">Order Total:</Typography>
              <Typography variant="h6" color="primary">{formatPrice(total)}</Typography>
            </Box>

            <Button
              variant="contained"
              color="secondary"
              fullWidth
              size="large"
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default CartPage;