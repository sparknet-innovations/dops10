/**
 * Formats a number into a USD currency string.
 * @param {number} amount
 * @returns {string} Formatted price string.
 */
export const formatPrice = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};