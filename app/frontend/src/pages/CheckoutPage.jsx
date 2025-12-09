import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Container, Typography, Box, Grid, TextField, Button, Paper, CircularProgress, Alert
} from '@mui/material';
// import { selectCartItems, selectCartTotal, clearCart } from '../features/cart/cartSlice';
import { placeOrder } from '../features/order/orderSlice';
import { formatPrice } from '../utils/helpers';
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';

import { clearCart } from '../features/cart/cartSlice'; // Only action from slice
import { selectCartItems, selectCartTotal } from '../features/cart/cartSelectors'; // Selectors from separate file

const CheckoutPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  // Local state for shipping details
  const [shippingDetails, setShippingDetails] = useState({
    // name: 'John Doe',
    // email: 'john.doe@example.com',
    // address: '123 MERN Stack Lane, Frontend City, 54321',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  if (cartItems.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h4" color="text.secondary">
          Your cart is empty. Nothing to checkout!
        </Typography>
        <Button onClick={() => navigate('/shop')} variant="contained" sx={{ mt: 3 }}>
          Start Shopping
        </Button>
      </Container>
    );
  }

  const handleChange = (e) => {
    setShippingDetails({ ...shippingDetails, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // 1. Construct the order data
    const orderData = {
      items: cartItems.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      customer: shippingDetails,
      total: total,
    };

    try {
      // 2. Make the POST request to the backend API
       const response = await fetch(
      `${process.env.REACT_APP_API_URL}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      const savedOrder = await response.json();

      if (response.ok) {
        // 3. On Success: Update Redux state and redirect
        dispatch(placeOrder(savedOrder));
        dispatch(clearCart());
        navigate('/order-confirmation');
      } else {
        // 4. On Failure: Show error message
        setError(savedOrder.message || 'Failed to place order. Please try again.');
        console.error('Order Submission Error:', savedOrder);
      }
    } catch (err) {
      console.error('Network Error:', err);
      setError('A network error occurred. Please check the server connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" gutterBottom align="center">
        <ShoppingCartCheckoutIcon fontSize="large" sx={{ mr: 1, verticalAlign: 'middle' }} />
        Checkout
      </Typography>
      <Grid container spacing={4}>
        {/* Shipping Form */}
        <Grid item xs={12} md={7}>
          <Paper elevation={3} sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom>
              Shipping Details
            </Typography>
            <Box component="form" onSubmit={handlePlaceOrder}>
              {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    label="Full Name"
                    name="name"
                    value={shippingDetails.name}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    label="Email Address"
                    name="email"
                    type="email"
                    value={shippingDetails.email}
                    onChange={handleChange}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    label="Shipping Address"
                    name="address"
                    value={shippingDetails.address}
                    onChange={handleChange}
                    multiline
                    rows={2}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    fullWidth
                    size="large"
                    disabled={loading}
                    startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <ShoppingCartCheckoutIcon />}
                    sx={{ mt: 3 }}
                  >
                    {loading ? 'Processing Order...' : `Place Order for ${formatPrice(total)}`}
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Paper>
        </Grid>

        {/* Order Summary */}
        <Grid item xs={12} md={5}>
          <Paper elevation={3} sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom>
              Order Summary
            </Typography>
            {cartItems.map((item) => (
              <Box key={item.id} display="flex" justifyContent="space-between" mb={1}>
                <Typography variant="body2">{item.name} (x{item.quantity})</Typography>
                <Typography variant="body2">{formatPrice(item.price * item.quantity)}</Typography>
              </Box>
            ))}
            <Box borderTop={1} borderColor="grey.300" mt={2} pt={2}>
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography variant="subtitle1">Total:</Typography>
                <Typography variant="h6" color="primary">{formatPrice(total)}</Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default CheckoutPage;