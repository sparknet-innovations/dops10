import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import {
  Container, Grid, Typography, Box, Rating, Button, Divider, Chip, Paper
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { formatPrice } from '../utils/helpers';
import { addItem } from '../features/cart/cartSlice';
import MessageDialog from '../components/MessageDialog/MessageDialog';
import QuantitySelector from '../components/QuantitySelector/QuantitySelector';

const ProductDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const products = useSelector(state => state.products.items);
  const product = products.find(p => p.id === id);

  const [quantity, setQuantity] = useState(1);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  if (!product) {
    return (
      <Container sx={{ py: 8 }}>
        <Typography variant="h4" color="error">Product Not Found</Typography>
        <Button onClick={() => navigate('/shop')}>Go to Shop</Button>
      </Container>
    );
  }

  const { name, price, imageUrl, rating, description, stock, category } = product;
  const isOutOfStock = stock === 0;

  const handleAddToCart = () => {
    dispatch(addItem({
      id,
      name,
      price,
      imageUrl,
      quantity: quantity,
    }));
    setSnackbarMessage(`${name} (x${quantity}) added to cart!`);
    setSnackbarOpen(true);
  };

  const handleQuantityChange = (newQuantity) => {
    setQuantity(newQuantity);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src={imageUrl}
              alt={name}
              sx={{ width: '100%', height: 'auto', maxHeight: 500, objectFit: 'cover', borderRadius: 2 }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Chip label={category} color="primary" variant="outlined" sx={{ mb: 1 }} />
            <Typography variant="h3" gutterBottom>{name}</Typography>

            <Box display="flex" alignItems="center" mb={2}>
              <Rating value={rating} precision={0.1} readOnly size="medium" />
              <Typography variant="body1" color="text.secondary" sx={{ ml: 1 }}>
                ({rating} stars)
              </Typography>
            </Box>

            <Typography variant="h4" color="primary" gutterBottom>
              {formatPrice(price)}
            </Typography>

            <Divider sx={{ my: 2 }} />

            <Typography variant="body1" paragraph>
              {description}
            </Typography>

            <Box mb={3}>
              <Chip
                label={isOutOfStock ? 'Out of Stock' : `In Stock: ${stock}`}
                color={isOutOfStock ? 'error' : 'success'}
                sx={{ fontSize: '1rem', p: 1 }}
              />
            </Box>

            <Box display="flex" alignItems="center" gap={2} mb={3}>
              <QuantitySelector
                quantity={quantity}
                onDecrease={() => handleQuantityChange(quantity - 1)}
                onIncrease={() => handleQuantityChange(quantity + 1)}
                onQuantityChange={handleQuantityChange}
                maxQuantity={stock}
              />
              <Button
                variant="contained"
                color="secondary"
                size="large"
                startIcon={<ShoppingCartIcon />}
                onClick={handleAddToCart}
                disabled={isOutOfStock || quantity > stock}
              >
                Add to Cart
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
      <MessageDialog
        open={snackbarOpen}
        handleClose={handleSnackbarClose}
        message={snackbarMessage}
      />
    </Container>
  );
};

export default ProductDetailPage;