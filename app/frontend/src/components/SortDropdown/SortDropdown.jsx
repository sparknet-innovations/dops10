import React from 'react';
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { setSortOrder } from '../../features/products/productSlice';

const sortOptions = [
  { value: 'default', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating-desc', label: 'Rating: Highest' },
  { value: 'name-asc', label: 'Name: A-Z' },
];

const SortDropdown = () => {
  const dispatch = useDispatch();
  const currentSort = useSelector(state => state.products.sortOrder);

  const handleChange = (event) => {
    dispatch(setSortOrder(event.target.value));
  };

  return (
    <FormControl sx={{ minWidth: 180 }} size="small">
      <InputLabel id="sort-select-label">Sort By</InputLabel>
      <Select
        labelId="sort-select-label"
        value={currentSort}
        label="Sort By"
        onChange={handleChange}
      >
        {sortOptions.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default SortDropdown;