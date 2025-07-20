/**
 * useSearch Hook - Updated to work with your backend API
 */

import { useState, useEffect } from "react";
import axios from "axios";

const useSearch = ({ brandId = null, type = "all" } = {}) => {
  const [brands, setBrands] = useState([]);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [resultCount, setResultCount] = useState(null);
  const [searchPerformed, setSearchPerformed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Handle search functionality
  const handleSearch = async (query) => {
    if (!query || query.trim() === "") {
      // Reset to default state
      setSearchPerformed(false);
      setBrands([]);
      setProducts([]);
      setFilteredProducts([]);
      setResultCount(null);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Build search parameters
      const searchParams = {
        query: query.trim(),
        limit: 100, // Get more results for filtering
      };

      // Add type filter if not "all"
      if (type && type !== "all") {
        searchParams.type = type;
      }

      // Add brand filter if searching within a specific brand
      if (brandId) {
        searchParams.brand_id = brandId;
      }

      // Use your search endpoint
      const response = await axios.get('http://localhost:8000/api/search', {
        params: searchParams
      });

      const searchData = response.data;
      
      // Update state with search results
      setBrands(searchData.brands || []);
      setProducts(searchData.products || []);
      setFilteredProducts(searchData.products || []);
      setResultCount(searchData.products ? searchData.products.length : 0);
      setSearchPerformed(true);

    } catch (err) {
      console.error('Search failed:', err);
      setError('Search failed. Please try again.');
      setBrands([]);
      setProducts([]);
      setFilteredProducts([]);
      setResultCount(0);
      setSearchPerformed(true);
    } finally {
      setLoading(false);
    }
  };

  // Load all products when component mounts (for non-search scenarios)
  const loadAllProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      let response;
      if (brandId) {
        // Load products for specific brand
        response = await axios.get(`http://localhost:8000/api/brands/${brandId}/products`, {
          params: { limit: 100 }
        });
        setProducts(response.data);
        setFilteredProducts(response.data);
      } else {
        // Load all products
        response = await axios.get('http://localhost:8000/api/products', {
          params: { limit: 100 }
        });
        setProducts(response.data);
        setFilteredProducts(response.data);
      }

    } catch (err) {
      console.error('Failed to load products:', err);
      setError('Failed to load products.');
      setProducts([]);
      setFilteredProducts([]);
    } finally {
      setLoading(false);
    }
  };

  // Effect to filter products when type changes
  useEffect(() => {
    if (searchPerformed) {
      let filtered = products;
      
      if (type && type !== "all") {
        filtered = products.filter(product => 
          product.type?.toLowerCase() === type.toLowerCase()
        );
      }
      
      setFilteredProducts(filtered);
      setResultCount(filtered.length);
    }
  }, [type, products, searchPerformed]);

  // Clear search and reset to default state
  const clearSearch = () => {
    setSearchPerformed(false);
    setBrands([]);
    setProducts([]);
    setFilteredProducts([]);
    setResultCount(null);
    setError(null);
  };

  // Reset search state (for filter changes)
  const resetSearchState = () => {
    setSearchPerformed(false);
    setBrands([]);
    setProducts([]);
    setFilteredProducts([]);
    setResultCount(null);
  };

  // Get search suggestions (optional enhancement)
  const getSearchSuggestions = async (query) => {
    if (!query || query.length < 2) return [];

    try {
      const response = await axios.get('http://localhost:8000/api/search/suggestions', {
        params: { query, limit: 5 }
      });
      return response.data.suggestions || [];
    } catch (err) {
      console.error('Failed to get search suggestions:', err);
      return [];
    }
  };

  return {
    // Data
    brands,
    products,
    filteredProducts,
    resultCount,
    
    // Status
    searchPerformed,
    loading,
    error,
    
    // Functions
    handleSearch,
    clearSearch,
    resetSearchState,
    loadAllProducts,
    getSearchSuggestions,
  };
};

export default useSearch;