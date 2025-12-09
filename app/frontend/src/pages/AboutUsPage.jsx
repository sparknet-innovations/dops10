import React from 'react';
import { Container, Typography, Box, Paper, Divider } from '@mui/material';

const AboutUsPage = () => {
  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom align="center" color="primary.main">
          🍽️ Our Story
        </Typography>
        <Divider sx={{ mb: 4 }} />

        <Box mb={4}>
          <Typography variant="h5" gutterBottom>
            The Kichen & Dinning Difference
          </Typography>
          <Typography variant="body1" paragraph>
            Founded on the principle that the kitchen is the heart of the home, Kichen & Dinning was created to bring high-quality, functional, and beautiful culinary tools and dining sets to every table. We believe that better tools lead to better meals, and better meals lead to happier memories.
          </Typography>
          <Typography variant="body1" paragraph>
            We meticulously curate our collection, focusing on durable materials, ergonomic design, and timeless aesthetics. From professional-grade cookware to elegant dinnerware, every product in our catalog is chosen to enhance your cooking and dining experience.
          </Typography>
        </Box>

        <Box mb={4}>
          <Typography variant="h5" gutterBottom>
            Our Mission
          </Typography>
          <Typography variant="body1" paragraph>
            Our mission is simple: **To inspire joy in the kitchen and at the dinner table.** We achieve this by offering an exceptional selection, prioritizing sustainability, and ensuring every customer finds exactly what they need to make their culinary dreams a reality.
          </Typography>
        </Box>

        <Box>
          <Typography variant="h5" gutterBottom>
            Sustainability Commitment
          </Typography>
          <Typography variant="body1" paragraph>
            We are committed to the environment. We partner with suppliers who utilize eco-friendly materials and sustainable manufacturing processes. Many of our products, particularly our bamboo and wooden items, are ethically sourced and designed to last a lifetime, reducing waste.
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default AboutUsPage;