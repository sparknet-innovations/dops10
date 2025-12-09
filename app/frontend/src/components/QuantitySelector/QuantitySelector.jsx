import React from 'react';
import { Box, Button, TextField } from '@mui/material';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';

const QuantitySelector = ({ quantity, onDecrease, onIncrease, onQuantityChange, maxQuantity = 100 }) => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', width: 120 }}>
      <Button
        variant="outlined"
        onClick={onDecrease}
        disabled={quantity <= 1}
        size="small"
        sx={{ minWidth: 30, p: 0.5 }}
      >
        <RemoveIcon fontSize="small" />
      </Button>
      <TextField
        value={quantity}
        onChange={(e) => {
          const value = Math.max(1, Math.min(maxQuantity, parseInt(e.target.value) || 1));
          onQuantityChange(value);
        }}
        size="small"
        sx={{ mx: 0.5, '& input': { textAlign: 'center', p: 1 } }}
        inputProps={{ min: 1, max: maxQuantity, style: { padding: '8px 4px' } }}
        
      />
      <Button
        variant="outlined"
        onClick={onIncrease}
        disabled={quantity >= maxQuantity}
        size="small"
        sx={{ minWidth: 30, p: 0.5 }}
      >
        <AddIcon fontSize="small" />
      </Button>
    </Box>
  );
};

export default QuantitySelector;