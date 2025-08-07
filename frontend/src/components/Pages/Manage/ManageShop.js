import React, { useState, useMemo, useEffect } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import BrandData from "../../../Data/BrandData";
import SearchBarWithFilter from "../../Elements/SearchBar/SearchBar";
import useSearch from "../../Elements/UseSearch/UseSearch";
import CardGrid from "../../Market/ProductLayout/ProductRow";
import FinanceSummary from "../../Elements/BalanceCard/BalanceCard";

import { SELLER_PRIVATE_KEY } from "../../../constants/constants";
import { ethers } from "ethers";

const Img = styled("img")({
  width: "auto",
  height: 70,
  objectFit: "cover",
  marginRight: 10,
});

export default function ManageShop({ id = 1 }) {
  const Navigate = useNavigate();
  const brand = useMemo(() => BrandData.find((b) => b.id === id), [id]);

  const [selection, setSelection] = useState("all");
  const [search, setSearch] = useState("");
  const [brandProducts, setBrandProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const seller = new ethers.Wallet(SELLER_PRIVATE_KEY);

  // Use the search hook with brand filtering
  const {
    filteredProducts,
    handleSearch,
    clearSearch,
    resetSearchState,
    searchPerformed,
    resultCount,
  } = useSearch({ brandId: brand?.name, type: selection });

  // Load brand's products on component mount
  useEffect(() => {
    if (brand?.name) {
      loadBrandProducts();
    }
  }, [brand?.name, selection]);

  const loadBrandProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Load products for this specific brand/seller
      const response = await axios.get(`http://localhost:8000/api/brands/${brand.name}/products`, {
        params: { 
          limit: 100,
          type: selection === "all" ? undefined : selection
        }
      });
      
      setBrandProducts(response.data);
    } catch (err) {
      console.error('Failed to load brand products:', err);
      setError('Failed to load your products. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle search with filter
  const handleSearchWithFilter = async () => {
    if (search.trim()) {
      await handleSearch(search);
    } else {
      clearSearch();
      await loadBrandProducts();
    }
  };

  // Handle filter change
  const handleFilterChange = (newSelection) => {
    setSelection(newSelection);
    
    if (search.trim()) {
      handleSearch(search);
    } else {
      resetSearchState();
    }
  };

  // Handle clear search
  const handleClearSearch = () => {
    setSearch("");
    clearSearch();
    loadBrandProducts();
  };

  // Get products to display (search results or brand products)
  const getProductsToDisplay = () => {
    if (searchPerformed) {
      return filteredProducts;
    }
    return brandProducts;
  };

  if (loading) {
    return (
      <Box sx={{ padding: 2, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <Typography variant="h5">Loading your products...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ padding: 2, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <Typography variant="h5" color="error">{error}</Typography>
        <Button onClick={loadBrandProducts} sx={{ ml: 2 }}>
          Retry
        </Button>
      </Box>
    );
  }

  return (
    <>
      <Box sx={{ padding: 2 }}>
        <Box display="flex" justifyContent="space-between" flexDirection={{ xs: "column", md: "row" }} gap={2} p={2}>
          <Typography variant="h4" sx={{ fontSize: 50 }}>Manage Your Shop</Typography>
          <Box display="flex" alignItems="center" gap={2}>
            <Img src={brand?.image} />
            <Typography variant="h4" fontSize={40}>{brand?.name}</Typography>
          </Box>
        </Box>

        <FinanceSummary walletAddress={seller.address} />
        
        <Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, padding: 2 }}>
            <Typography variant="h1" fontFamily={"Gabarito"}>
              Your Products
            </Typography>
            {/* Updated button to navigate to AddProduct page */}
            <Button sx={{ width: "150px" }} onClick={() => Navigate("/add-product")}>
              Add Product
            </Button>
          </Box>

          <SearchBarWithFilter
            search={search}
            setSearch={setSearch}
            selection={selection}
            setSelection={setSelection}
            onSearch={handleSearchWithFilter}
            onFilterChange={handleFilterChange}
            onClear={handleClearSearch}
          />

          {/* Search results or no results message */}
          {searchPerformed && resultCount === 0 ? (
            <Box sx={{ display: "flex", justifyContent: "center", m: 2 }}>
              <Typography variant="h4">No products found matching your search!</Typography>
            </Box>
          ) : searchPerformed && resultCount !== null ? (
            <Box sx={{ display: "flex", justifyContent: "center", m: 2 }}>
              <Typography variant="h4">
                {resultCount} product{resultCount !== 1 && 's'} found!
              </Typography>
            </Box>
          ) : null}

          {/* Display products */}
          {getProductsToDisplay().length === 0 && !searchPerformed ? (
            <Box sx={{ display: "flex", justifyContent: "center", m: 2 }}>
              <Typography variant="h5">You haven't added any products yet.</Typography>
            </Box>
          ) : (
            <CardGrid data={getProductsToDisplay()} path="/product-form/" label="Edit" />
          )}
        </Box>
      </Box>
    </>
  );
}