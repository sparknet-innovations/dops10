import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Container, Grid, Typography, Box, TextField } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { selectFilteredAndSortedProducts } from '../features/products/productSelectors';
import { setSearchQuery } from '../features/products/productSlice';
import ProductCard from '../components/ProductCard/ProductCard';
import CategoryFilter from '../components/CategoryFilter/CategoryFilter';
import SortDropdown from '../components/SortDropdown/SortDropdown';
import MessageDialog from '../components/MessageDialog/MessageDialog';

const ShopNowPage = () => {
  const dispatch = useDispatch();
  const products = useSelector(selectFilteredAndSortedProducts);
  const searchQuery = useSelector(state => state.products.searchQuery);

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

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h3" gutterBottom align="center">
        Explore Our Catalog
      </Typography>
      <Grid container spacing={4}>
        {/* Left Column: Filters */}
        <Grid item xs={12} md={3}>
          <Box sx={{ position: 'sticky', top: 20 }}>
            {/* Search Bar */}
            <TextField
              fullWidth
              label="Search Products"
              value={searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              variant="outlined"
              size="small"
              InputProps={{
                startAdornment: <SearchIcon sx={{ mr: 1 }} />,
              }}
              sx={{ mb: 3 }}
            />
            {/* Category Filter */}
            <CategoryFilter />
          </Box>
        </Grid>

        {/* Right Column: Products */}
        <Grid item xs={12} md={9}>
          <Box display="flex" justifyContent="flex-end" mb={2}>
            <SortDropdown />
          </Box>
          <Grid container spacing={3}>
            {products.length > 0 ? (
              products.map((product) => (
                <Grid item key={product.id} xs={12} sm={6} lg={4}>
                  <ProductCard product={product} showSnackbar={showSnackbar} />
                </Grid>
              ))
            ) : (
              <Box sx={{ p: 4 }}>
                <Typography variant="h5" color="text.secondary">
                  No products found matching your criteria.
                </Typography>
              </Box>
            )}
          </Grid>
        </Grid>
      </Grid>
      <MessageDialog
        open={snackbarOpen}
        handleClose={handleSnackbarClose}
        message={snackbarMessage}
      />
    </Container>
  );
};

export default ShopNowPage;