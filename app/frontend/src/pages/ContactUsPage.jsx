import React from 'react';
import {
  Container, Typography, Box, Paper, Divider, Grid, TextField, Button
} from '@mui/material';
import MailOutlineIcon from '@mui/icons-material/MailOutline';

const ContactUsPage = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you shortly. (This is a simulated submission)');
  };

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Typography variant="h3" component="h1" gutterBottom align="center" color="primary.main">
        <MailOutlineIcon sx={{ mr: 1, verticalAlign: 'middle' }} fontSize="large" />
        Get In Touch
      </Typography>
      <Typography variant="h6" align="center" color="text.secondary" paragraph>
        We're here to help with any questions, returns, or product inquiries.
      </Typography>

      <Grid container spacing={4} sx={{ mt: 3 }}>
        {/* Contact Form */}
        <Grid item xs={12} md={7}>
          <Paper elevation={3} sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom>
              Send us a Message
            </Typography>
            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth required label="Your Name" variant="outlined" />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth required type="email" label="Your Email" variant="outlined" />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth required label="Subject" variant="outlined" />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth required multiline rows={4} label="Your Message" variant="outlined" />
                </Grid>
                <Grid item xs={12}>
                  <Button type="submit" variant="contained" color="secondary" size="large">
                    Submit Message
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Paper>
        </Grid>

        {/* Information */}
        <Grid item xs={12} md={5}>
          <Paper elevation={3} sx={{ p: 4 }}>
            <Typography variant="h5" gutterBottom>
              Our Details
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Box mb={2}>
              <Typography variant="subtitle1" fontWeight="bold">Email Support</Typography>
              <Typography variant="body1">support@knd.com (Fastest response)</Typography>
            </Box>
            <Box mb={2}>
              <Typography variant="subtitle1" fontWeight="bold">Phone</Typography>
              <Typography variant="body1">+1 (555) 123-4567 (Mon - Fri, 9am - 5pm EST)</Typography>
            </Box>
            <Box>
              <Typography variant="subtitle1" fontWeight="bold">Headquarters</Typography>
              <Typography variant="body1">101 Kitchen St.</Typography>
              <Typography variant="body1">Culinary City, CA 90210</Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ContactUsPage;