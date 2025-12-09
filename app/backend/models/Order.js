const mongoose = require('mongoose');

// Define the schema for the Order
const orderSchema = new mongoose.Schema(
  {
    // The cart items at the time of purchase
    items: {
      type: [Object], // Array of objects containing product details, quantity, etc.
      required: true,
    },
    // Customer shipping/billing information
    customer: {
      type: {
        name: {
          type: String,
          required: true,
        },
        email: {
          type: String,
          required: true,
        },
        address: {
          type: String,
          required: true,
        },
        // Additional optional fields (e.g., phone, city, zip) could be added here
      },
      required: true,
    },
    // The final total amount
    total: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt fields
  }
);

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;