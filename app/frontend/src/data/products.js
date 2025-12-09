// This is the definitive update for placeholder image background color,
// aligning it with the web app's primary color (#005f59).

const getPlaceholderUrl = (productName) => {
    // Sanitize the product name to be URL-friendly (replace spaces with -)
    const sanitizedName = productName.replace(/\s+/g, '-');
    // 🛑 CRITICAL CHANGE: Updated background color from '1e88e5' (blue) to '005f59' (dark teal/green)
    return `https://placehold.co/600x400/005f59/ffffff?text=${sanitizedName}`;
};

export const products = [
  { 
    id: 'p01', 
    name: 'Elegant 16-Piece Ceramic Dinner Set', 
    category: 'Dinnerware', 
    price: 129.99, 
    imageUrl: getPlaceholderUrl('Ceramic-Dinner-Set'), 
    rating: 4.5, 
    stock: 15, 
    description: 'A matte finish, minimalist 16-piece ceramic dinner set, perfect for any modern dining occasion. Microwave and dishwasher safe.' 
  },
  { 
    id: 'p02', 
    name: '24-Piece Stainless Steel Utensil Set', 
    category: 'Cutlery', 
    price: 45.50, 
    imageUrl: getPlaceholderUrl('Stainless-Utensil-Set'), 
    rating: 4.8, 
    stock: 22, 
    description: 'Premium stainless steel cutlery set with ergonomic handles and a mirror polish finish. Includes forks, knives, and spoons.' 
  },
  { 
    id: 'p03', 
    name: '12-Inch Non-Stick Induction Frying Pan', 
    category: 'Cookware', 
    price: 79.99, 
    imageUrl: getPlaceholderUrl('Induction-Frying-Pan'), 
    rating: 4.2, 
    stock: 8, 
    description: 'Professional grade non-stick frying pan, safe for all cooktops including induction. PFOA-free coating for healthy cooking.' 
  },
  { 
    id: 'p04', 
    name: 'Large Organic Bamboo Cutting Board', 
    category: 'Kitchen Tools', 
    price: 24.00, 
    imageUrl: getPlaceholderUrl('Bamboo-Cutting-Board'), 
    rating: 4.9, 
    stock: 30, 
    description: 'Durable, knife-friendly, and eco-friendly large bamboo cutting board with a juice groove.' 
  },
  { 
    id: 'p05', 
    name: 'Set of 6 Classic Highball Glass Tumblers', 
    category: 'Glassware', 
    price: 35.75, 
    imageUrl: getPlaceholderUrl('Highball-Glass-Tumblers'), 
    rating: 4.1, 
    stock: 18, 
    description: 'Heavy base, clear glass tumblers perfect for water, juice, or cocktails. Dishwasher safe.' 
  },
  { 
    id: 'p06', 
    name: 'Precision Digital Kitchen Scale', 
    category: 'Gadgets', 
    price: 19.99, 
    imageUrl: getPlaceholderUrl('Digital-Kitchen-Scale'), 
    rating: 4.4, 
    stock: 25, 
    description: 'High-precision digital scale with a tare function, essential for accurate baking and meal prepping.' 
  },
  { 
    id: 'p07', 
    name: '5-Quart Enameled Cast Iron Dutch Oven', 
    category: 'Cookware', 
    price: 159.00, 
    imageUrl: getPlaceholderUrl('Cast-Iron-Dutch-Oven'), 
    rating: 4.7, 
    stock: 5, 
    description: 'Heavy-duty cast iron Dutch oven with chip-resistant enamel coating. Perfect for slow cooking, baking, and frying.' 
  },
  { 
    id: 'p08', 
    name: 'Semi-Automatic Home Espresso Maker', 
    category: 'Gadgets', 
    price: 299.99, 
    imageUrl: getPlaceholderUrl('Home-Espresso-Maker'), 
    rating: 4.6, 
    stock: 12, 
    description: 'Craft café-quality espresso, latte, and cappuccino at home with the built-in steam wand.' 
  },
  { 
    id: 'p09', 
    name: 'Outdoor Melamine Plate and Bowl Set', 
    category: 'Dinnerware', 
    price: 55.00, 
    imageUrl: getPlaceholderUrl('Melamine-Plate-Set'), 
    rating: 3.9, 
    stock: 20, 
    description: 'Lightweight and shatterproof melamine set, ideal for outdoor dining, picnics, and children.' 
  },
  { 
    id: 'p10', 
    name: '8-Inch German Steel Chef Knife', 
    category: 'Cutlery', 
    price: 89.99, 
    imageUrl: getPlaceholderUrl('German-Chef-Knife'), 
    rating: 4.8, 
    stock: 10, 
    description: 'Forged German high-carbon steel chef knife with superior edge retention and balance.' 
  },
  { 
    id: 'p11', 
    name: 'Airtight Glass Food Storage Containers (Set of 10)', 
    category: 'Storage', 
    price: 30.00, 
    imageUrl: getPlaceholderUrl('Glass-Storage-Containers'), 
    rating: 4.3, 
    stock: 40, 
    description: 'Leak-proof, BPA-free glass containers with secure locking lids. Perfect for meal prep.' 
  },
  { 
    id: 'p12', 
    name: 'Set of 4 Crystal Stemless Wine Glasses', 
    category: 'Glassware', 
    price: 49.99, 
    imageUrl: getPlaceholderUrl('Stemless-Wine-Glasses'), 
    rating: 4.5, 
    stock: 17, 
    description: 'Elegant, break-resistant crystal wine glasses designed to enhance aeration and flavor.' 
  },
  { 
    id: 'p13', 
    name: 'High-Power Professional Blender', 
    category: 'Gadgets', 
    price: 189.50, 
    imageUrl: getPlaceholderUrl('Professional-Blender'), 
    rating: 4.4, 
    stock: 9, 
    description: 'Crush ice and blend tough ingredients smoothly with its 1200W motor and multiple speed settings.' 
  },
  { 
    id: 'p14', 
    name: '5-Piece Heat-Resistant Silicone Spatula Set', 
    category: 'Kitchen Tools', 
    price: 15.99, 
    imageUrl: getPlaceholderUrl('Silicone-Spatula-Set'), 
    rating: 4.0, 
    stock: 35, 
    description: 'Non-scratch, durable silicone set ideal for scraping, stirring, and high-heat cooking.' 
  },
  { 
    id: 'p15', 
    name: 'Out of Stock: Large Insulated Stainless Steel Bottle', 
    category: 'Storage', 
    price: 29.00, 
    imageUrl: getPlaceholderUrl('Insulated-Steel-Bottle'), 
    rating: 4.7, 
    stock: 0, 
    description: 'Keeps drinks hot for 12 hours or cold for 24. Perfect for the chef on the go. (Currently out of stock)' 
  },
  { 
    id: 'p16', 
    name: 'Set of 4 Large Porcelain Coffee Mugs', 
    category: 'Dinnerware', 
    price: 39.99, 
    imageUrl: getPlaceholderUrl('Porcelain-Coffee-Mugs'), 
    rating: 4.6, 
    stock: 20, 
    description: 'Classic, durable porcelain mugs, perfect for your morning brew or evening tea.' 
  },
  { 
    id: 'p17', 
    name: 'Traditional Wooden Rolling Pin', 
    category: 'Kitchen Tools', 
    price: 18.00, 
    imageUrl: getPlaceholderUrl('Wooden-Rolling-Pin'), 
    rating: 4.3, 
    stock: 25, 
    description: 'Solid beech wood rolling pin with comfortable handles, essential for pastry and dough work.' 
  },
  { 
    id: 'p18', 
    name: 'Portable Single Induction Cooktop', 
    category: 'Cookware', 
    price: 99.99, 
    imageUrl: getPlaceholderUrl('Single-Induction-Cooktop'), 
    rating: 4.1, 
    stock: 7, 
    description: 'Fast, energy-efficient, and easy-to-clean single induction burner for extra cooking space.' 
  }
];

/**
 * Helper function to get a list of all unique categories.
 * @returns {string[]} Array of unique categories, including "All Products".
 */
export const getCategories = () => {
  const categories = products.map(p => p.category);
  return ['All Products', ...new Set(categories)];
};