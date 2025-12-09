import { createSelector } from '@reduxjs/toolkit';

const selectProductItems = (state) => state.products.items;
const selectCategoryFilter = (state) => state.products.categoryFilter;
const selectSortOrder = (state) => state.products.sortOrder;
const selectSearchQuery = (state) => state.products.searchQuery.toLowerCase();

export const selectFilteredAndSortedProducts = createSelector(
  [selectProductItems, selectCategoryFilter, selectSortOrder, selectSearchQuery],
  (items, categoryFilter, sortOrder, searchQuery) => {
    // 1. Filter by Category
    let filteredProducts = items.filter(product =>
      categoryFilter === 'All Products' || product.category === categoryFilter
    );

    // 2. Filter by Search Query
    if (searchQuery) {
      filteredProducts = filteredProducts.filter(product =>
        product.name.toLowerCase().includes(searchQuery) ||
        product.description.toLowerCase().includes(searchQuery)
      );
    }

    // 3. Sort
    return [...filteredProducts].sort((a, b) => {
      switch (sortOrder) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'rating-desc':
          return b.rating - a.rating;
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'default':
        default:
          return 0; // Maintain original order
      }
    });
  }
);