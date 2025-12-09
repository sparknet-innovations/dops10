import React from 'react';
import { Card, CardMedia, CardContent, Typography, Button, Box, Rating, CardActions } from '@mui/material';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addItem } from '../../features/cart/cartSlice';
import { formatPrice } from '../../utils/helpers';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

const ProductCard = ({ product, showSnackbar }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id, name, price, imageUrl, rating, stock } = product;

  const handleAddToCart = () => {
    dispatch(addItem({
      id,
      name,
      price,
      imageUrl,
      quantity: 1,
    }));
    showSnackbar(`${name} added to cart!`);
  };

  const isOutOfStock = stock === 0;

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: '0.3s', '&:hover': { boxShadow: 6 } }}>
      <CardMedia
        component="img"
        height="140"
        image={imageUrl}
        alt={name}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h6" component="div" sx={{ minHeight: 60, overflow: 'hidden' }}>
          {name}
        </Typography>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
          <Typography variant="h5" color="primary">
            {formatPrice(price)}
          </Typography>
          <Rating value={rating} precision={0.5} readOnly size="small" />
        </Box>
        <Typography variant="body2" color={isOutOfStock ? 'error.main' : 'success.main'}>
          {isOutOfStock ? 'Out of Stock' : `In Stock: ${stock}`}
        </Typography>
      </CardContent>
      <CardActions sx={{ p: 2, display: 'flex', justifyContent: 'space-between' }}>
        <Button size="small" color="primary" onClick={() => navigate(`/products/${id}`)}>
          Details
        </Button>
        <Button
          size="small"
          variant="contained"
          color="secondary"
          startIcon={<ShoppingCartIcon />}
          onClick={handleAddToCart}
          disabled={isOutOfStock}
        >
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );
};

export default ProductCard;