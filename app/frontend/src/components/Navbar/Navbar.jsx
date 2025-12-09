import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Badge, IconButton } from '@mui/material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FastfoodIcon from '@mui/icons-material/Fastfood';
import { selectCartItemCount } from '../../features/cart/cartSelectors';

const Navbar = () => {
  const navigate = useNavigate();
  const cartItemCount = useSelector(selectCartItemCount);

  return (
    <AppBar position="sticky" color="primary" elevation={0}>
      <Toolbar>
        <FastfoodIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1, color: 'white' }} />
        <Typography
          variant="h6"
          noWrap
          component={RouterLink}
          to="/"
          sx={{
            mr: 2,
            fontWeight: 700,
            letterSpacing: '.1rem',
            color: 'inherit',
            textDecoration: 'none',
          }}
        >
          Kichen & Dinning
        </Typography>

        <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
          {['Shop', 'About', 'Contact'].map((page) => (
            <Button
              key={page}
              component={RouterLink}
              to={`/${page.toLowerCase().replace(' ', '')}`}
              sx={{ my: 2, color: 'white', display: 'block' }}
            >
              {page}
            </Button>
          ))}
        </Box>

        <Box sx={{ flexGrow: 0 }}>
          <IconButton onClick={() => navigate('/cart')} color="inherit">
            <Badge badgeContent={cartItemCount} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;