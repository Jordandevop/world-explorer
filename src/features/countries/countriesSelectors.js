import { createSelector } from "@reduxjs/toolkit";

const selectItems = (state) => state.countries.items;
const selectSearchQuery = (state) => state.countries.searchQuery;
const selectSelectedRegion = (state) => state.countries.selectedRegion;
const selectCurrentPage = (state) => state.countries.currentPage;
const selectItemsPerPage = (state) => state.countries.itemsPerPage;

export const selectStatus = (state) => state.countries.status;
export const selectError = (state) => state.countries.error;
export const selectTotalCountries = (state) => state.countries.items.length;

export const selectFilteredCountries = createSelector(
  [selectItems, selectSearchQuery, selectSelectedRegion],
  (items, searchQuery, selectedRegion) =>
    items.filter((country) => {
      const matchSearch = country.name.common
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchRegion = selectedRegion
        ? country.region === selectedRegion
        : true;
      return matchSearch && matchRegion;
    }),
);

export const selectPaginatedCountries = createSelector(
  [selectFilteredCountries, selectCurrentPage, selectItemsPerPage],
  (filtered, currentPage, itemsPerPage) => {
    const start = (currentPage - 1) * itemsPerPage;
    return filtered.slice(start, start + itemsPerPage);
  },
);

export const selectTotalPages = createSelector(
  [selectFilteredCountries, selectItemsPerPage],
  (filtered, itemsPerPage) => Math.ceil(filtered.length / itemsPerPage),
);

export const selectTotalItems = createSelector(
  [selectFilteredCountries],
  (filtered) => filtered.length,
);

export { selectCurrentPage };
