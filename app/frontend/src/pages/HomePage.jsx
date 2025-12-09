import React, { useState } from 'react';
import { Container, Box, Typography, Button, Grid, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard/ProductCard';
import MessageDialog from '../components/MessageDialog/MessageDialog';
import { selectFilteredAndSortedProducts } from '../features/products/productSelectors';

const HomePage = () => {
  const navigate = useNavigate();
  const products = useSelector(selectFilteredAndSortedProducts); // Use the base selector for simplicity here

  // For the MessageDialog (Snackbar)
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  const showSnackbar = (message) => {
    setSnackbarMessage(message);
    setSnackbarOpen(true);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  // Logic to select featured products
  const topRated = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  const latestArrivals = [...products]
    .slice(-4) // Assuming later IDs/positions mean later additions
    .reverse();

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          backgroundImage: 'url(https://placehold.co/1920x600/005f59/ffffff/Kitchen%20Essentials)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '60vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          color: 'white',
          p: 4,
        }}
      >
        <Box sx={{ bgcolor: 'rgba(0, 0, 0, 0.5)', p: 4, borderRadius: 2 }}>
          <Typography variant="h1" gutterBottom sx={{ textShadow: '2px 2px #000' }}>
            Elevate Your Culinary Space
          </Typography>
          <Typography variant="h5" mb={3}>
            Shop the finest selection of Kichen and Dinning essentials.
          </Typography>
          <Button
            variant="contained"
            color="secondary"
            size="large"
            onClick={() => navigate('/shop')}
            sx={{ fontWeight: 'bold' }}
          >
            Shop Now
          </Button>
        </Box>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Top Rated Products */}
        <Typography variant="h4" component="h2" align="center" gutterBottom sx={{ mt: 4, mb: 3 }}>
          ⭐ Top Rated Products
        </Typography>
        <Grid container spacing={4}>
          {topRated.map((product) => (
            <Grid item key={product.id} xs={12} sm={6} md={3}>
              <ProductCard product={product} showSnackbar={showSnackbar} />
            </Grid>
          ))}
        </Grid>

        {/* Latest Arrivals */}
        <Typography variant="h4" component="h2" align="center" gutterBottom sx={{ mt: 8, mb: 3 }}>
          ✨ Latest Arrivals
        </Typography>
        <Grid container spacing={4} sx={{ mb: 6 }}>
          {latestArrivals.map((product) => (
            <Grid item key={product.id} xs={12} sm={6} md={3}>
              <ProductCard product={product} showSnackbar={showSnackbar} />
            </Grid>
          ))}
        </Grid>
      </Container>
      
      <MessageDialog
        open={snackbarOpen}
        handleClose={handleSnackbarClose}
        message={snackbarMessage}
      />
    </Box>
  );
};

export default HomePage;