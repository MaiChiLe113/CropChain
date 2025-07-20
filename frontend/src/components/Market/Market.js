/**
 * - Author: Nguyen Duc Nam
 * - Student ID: 105544406
 * - File: Market.js
 * - Description: the market page
 */

// Import react and MUI
import { useNavigate } from "react-router-dom";
import { Button, Box, Typography} from "@mui/material";
import { useEffect, useState } from "react";
import TextField from "@mui/material/TextField";
import SearchBarWithFilter from "../Elements/SearchBar/SearchBar.js";
import useSearch from "../Elements/UseSearch/UseSearch.js";

// Import product data and components for displaying products and brands
import BrandCard from "./Brand Card/BrandCard.js";
import CardGrid from "./ProductLayout/ProductRow.js";
import axios from "axios";

export default function Market({ user }) {
  const [search, setSearch] = useState(""); // State to track search input
  const navigate = useNavigate(); // Hook for navigating between pages
  
  // State to hold current product type selection; default to "all"
  const [selection, setSelection] = useState("all");
  
  // State for brands with their products
  const [brandsWithProducts, setBrandsWithProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const {
    brands,
    products,
    filteredProducts,
    resultCount,
    searchPerformed,
    handleSearch,
    clearSearch,
    resetSearchState,
  } = useSearch({type: selection}); // no brandId = global search

  // Load brands with products on component mount and when filter changes
  useEffect(() => {
    if (!searchPerformed) {
      console.log('Loading brands with filter:', selection); // Debug log
      loadBrandsWithProducts();
    }
  }, [selection, searchPerformed]); // Added searchPerformed to dependencies

  useEffect(() => {
    loadBrandsWithProducts();
  }, []);

  const loadBrandsWithProducts = async () => {
    try {
      setLoading(true);
      
      // Get all brands first with filtered products
      const brandsResponse = await axios.get('http://localhost:8000/api/brands/with-products', {
        params: { 
          limit: 10,
          products_per_brand: 6,
          type: selection === "all" ? undefined : selection
        }
      });
      
      setBrandsWithProducts(brandsResponse.data);
      setError(null);
    } catch (err) {
      console.error('Failed to load brands with products:', err);
      setError('Failed to load products. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Filter products by type for search results
  const getFilteredProducts = () => {
    if (!searchPerformed) return [];
    
    if (selection === "all") {
      return filteredProducts;
    }
    
    return filteredProducts.filter(product => 
      product.type?.toLowerCase() === selection.toLowerCase()
    );
  };

  // Group products by brands for search results
  const getProductsByBrand = (brandId) => {
    const filtered = getFilteredProducts();
    return filtered
      .filter(p => p.brand_id === brandId || p.supermarket_id === brandId)
      .slice(0, 6);
  };

  // Handle search with type filtering
  const handleSearchWithFilter = async () => {
    if (search.trim()) {
      // Use search endpoint for searching
      await handleSearch(search);
    } else {
      // Reset to show all brands with products (filtered by type)
      clearSearch();
      await loadBrandsWithProducts();
    }
  };

  // Handle filter change
  const handleFilterChange = (newSelection) => {
    console.log('Filter changed to:', newSelection); // Debug log
    setSelection(newSelection);
    
    if (search.trim()) {
      // If there's a search query, re-search with new filter
      console.log('Re-searching with new filter'); // Debug log
      handleSearch(search);
    } else {
      // Clear search state and reload with filter
      resetSearchState();
    }
    // loadBrandsWithProducts will be called by useEffect when selection changes
  };

  // Handle clearing search
  const handleClearSearch = () => {
    setSearch("");
    clearSearch();
    loadBrandsWithProducts();
  };

  if (loading) {
    return (
      <Box sx={{ padding: 2, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <Typography variant="h5">Loading products...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ padding: 2, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <Typography variant="h5" color="error">{error}</Typography>
        <Button onClick={loadBrandsWithProducts} sx={{ ml: 2 }}>
          Retry
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ padding: 2 }}>
      {/* Search bar and wallet connection button */}
      <SearchBarWithFilter
        search={search}
        setSearch={setSearch}
        selection={selection}
        setSelection={setSelection}
        onSearch={handleSearchWithFilter}
        onFilterChange={handleFilterChange}
        onClear={handleClearSearch}
      />

      {/* Welcome message */}
      <Typography variant="h4" fontSize={40} fontWeight={600} marginLeft={2}>
        Welcome back!
      </Typography>
      <Typography variant="h6" fontSize={25} marginLeft={2}>
        Let's go shopping
      </Typography>

      {/* Search Results or Default Brand View */}
      {searchPerformed && resultCount === 0 ? (
        <Box sx={{ display: "flex", justifyContent: "center", m: 2 }}>
          <Typography variant="h4">No results found. Please try another keyword!</Typography>
        </Box>
      ) : searchPerformed ? (
        <>
          {/* Search Results */}
          {resultCount !== null && (
            <Box sx={{ display: "flex", justifyContent: "center", m: 2 }}>
              <Typography variant="h4">
                {resultCount} result{resultCount !== 1 && 's'} found!
              </Typography>
            </Box>
          )}
          
          {/* Display search results grouped by brand */}
          {brands.map((brand) => {
            const brandProducts = getProductsByBrand(brand.id);
            
            // Only show brands that have products matching the search
            if (brandProducts.length === 0) return null;
            
            return (
              <Box key={brand.id} sx={{ mb: 3 }}>
                <BrandCard data={brand} />
                <CardGrid data={brandProducts} />
              </Box>
            );
          })}
        </>
      ) : (
        <>
          {/* Default view - All brands with their products */}
          {brandsWithProducts.map((brand) => (
            <Box key={brand.id} sx={{ mb: 3 }}>
              <BrandCard data={brand} />
              <CardGrid data={brand.products || []} />
            </Box>
          ))}
        </>
      )}

      {/* Show message if no brands loaded */}
      {!searchPerformed && brandsWithProducts.length === 0 && !loading && (
        <Box sx={{ display: "flex", justifyContent: "center", m: 2 }}>
          <Typography variant="h5">No brands available at the moment.</Typography>
        </Box>
      )}
    </Box>
  );
}