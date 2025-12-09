import React from 'react';
import { Box, Typography, Container, Link, Grid } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import FastfoodIcon from '@mui/icons-material/Fastfood';

const Footer = () => {
  return (
    <Box sx={{ bgcolor: 'primary.main', color: 'white', p: 6, mt: 'auto' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Box display="flex" alignItems="center" mb={1}>
              <FastfoodIcon sx={{ mr: 1 }} />
              <Typography variant="h6" color="inherit">
                Kichen & Dinning
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              Your source for premium kitchen essentials and stylish dining accessories. Quality and function meet modern design.
            </Typography>
          </Grid>
          
          <Grid item xs={6} md={2}>
            <Typography variant="subtitle1" gutterBottom>
              Shop
            </Typography>
            <Link component={RouterLink} to="/shop" color="inherit" underline="none" display="block" sx={{ opacity: 0.7 }}>
              All Products
            </Link>
          </Grid>

          <Grid item xs={6} md={2}>
            <Typography variant="subtitle1" gutterBottom>
              Company
            </Typography>
            <Link component={RouterLink} to="/about" color="inherit" underline="none" display="block" sx={{ opacity: 0.7 }}>
              About Us
            </Link>
            <Link component={RouterLink} to="/contact" color="inherit" underline="none" display="block" sx={{ opacity: 0.7 }}>
              Contact
            </Link>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="subtitle1" gutterBottom>
              Contact Info
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              Email: support@knd.com
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              Phone: +1 (555) 123-4567
            </Typography>
          </Grid>
        </Grid>
        <Box mt={4} borderTop={1} borderColor="rgba(255, 255, 255, 0.2)" pt={2} textAlign="center">
          <Typography variant="caption" sx={{ opacity: 0.7 }}>
            © {new Date().getFullYear()} Kichen & Dinning. All rights reserved. Built with MERN Stack.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;