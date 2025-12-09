import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { getCategories } from '../../data/products';
import { setCategoryFilter } from '../../features/products/productSlice';

const CategoryFilter = () => {
  const dispatch = useDispatch();
  const currentFilter = useSelector(state => state.products.categoryFilter);
  const categories = getCategories();

  const handleFilterChange = (category) => {
    dispatch(setCategoryFilter(category));
  };

  return (
    <Box sx={{ p: 2, borderRight: 1, borderColor: 'grey.200', minWidth: 200 }}>
      <Typography variant="h6" gutterBottom>
        Categories
      </Typography>
      {categories.map((category) => (
        <Button
          key={category}
          fullWidth
          variant={currentFilter === category ? 'contained' : 'text'}
          onClick={() => handleFilterChange(category)}
          sx={{
            justifyContent: 'flex-start',
            mb: 1,
            color: currentFilter === category ? 'white' : 'primary.main',
          }}
        >
          {category}
        </Button>
      ))}
    </Box>
  );
};

export default CategoryFilter;