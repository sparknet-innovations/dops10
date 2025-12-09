const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cors = require('cors');
const orderRoutes = require('./routes/orderRoutes');

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// --- Middleware Setup ---
// Enable CORS for frontend running on localhost:3000
app.use(cors({
  origin: process.env.SERVER_URL,
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  credentials: true,
}));

// Body parser for JSON data
app.use(express.json());

// --- API Routes ---
app.get('/', (req, res) => {
  res.send('Kichen and Dinning E-Commerce API is running...');
});
app.use('/api/orders', orderRoutes); // Mount order routes

// --- Database Connection and Server Start ---
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected successfully.');
    // Start the server only after the DB connection is successful
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    // Exit process with failure
    process.exit(1);
  });