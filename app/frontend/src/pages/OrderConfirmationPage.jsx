import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useNavigate } from 'react-router-dom';
import {
  Container, Typography, Box, Paper, Divider, Button, List, ListItem, ListItemText
} from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { selectOrder } from '../features/order/orderSlice';
import { formatPrice } from '../utils/helpers';

const OrderConfirmationPage = () => {
  const navigate = useNavigate();
  const orderDetails = useSelector(selectOrder);

  // Guard: Redirect to home if there are no order details (direct access)
  if (!orderDetails || !orderDetails._id) {
    return <Navigate to="/" replace />;
  }

  const { _id, total, customer, items, createdAt } = orderDetails;
  const orderDate = new Date(createdAt).toLocaleDateString();

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Paper elevation={5} sx={{ p: 4, textAlign: 'center' }}>
        <CheckCircleOutlineIcon color="success" sx={{ fontSize: 80, mb: 2 }} />
        <Typography variant="h3" color="success.main" gutterBottom>
          Thank You For Your Order!
        </Typography>
        <Typography variant="h5" gutterBottom>
          Your order has been successfully placed.
        </Typography>

        <Divider sx={{ my: 3 }} />

        <Box sx={{ textAlign: 'left', mb: 3 }}>
          <Typography variant="h6">Order Details</Typography>
          <Typography><strong>Order ID:</strong> {_id}</Typography>
          <Typography><strong>Date:</strong> {orderDate}</Typography>
          <Typography><strong>Total Paid:</strong> <span style={{ color: 'red', fontWeight: 'bold' }}>{formatPrice(total)}</span></Typography>
        </Box>

        <Box sx={{ textAlign: 'left', mb: 3 }}>
          <Typography variant="h6">Shipping To</Typography>
          <Typography>{customer.name}</Typography>
          <Typography>{customer.address}</Typography>
          <Typography>{customer.email}</Typography>
        </Box>

        <Box sx={{ textAlign: 'left', mb: 3 }}>
          <Typography variant="h6">Items Ordered</Typography>
          <List dense>
            {items.map((item, index) => (
              <ListItem key={index} disablePadding>
                <ListItemText
                  primary={`${item.name} (x${item.quantity})`}
                  secondary={formatPrice(item.price * item.quantity)}
                />
              </ListItem>
            ))}
          </List>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Button
          variant="contained"
          color="secondary"
          onClick={() => navigate('/shop')}
          sx={{ mr: 2 }}
        >
          Continue Shopping
        </Button>
        <Button
          variant="outlined"
          onClick={() => navigate('/')}
        >
          Go to Home
        </Button>
      </Paper>
    </Container>
  );
};

export default OrderConfirmationPage;