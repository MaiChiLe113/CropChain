/**
 * - Author: Nguyen Duc Nam
 * - Student ID: 105544406
 * - File: Shop.js
 * - Description: sample page when visiting a shop through market
 */
// Import react and MUI components
import { useState } from "react";
import { useParams } from "react-router-dom";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import { useEffect } from "react";
import axios from "axios";

// Import product data and components for displaying products
import useSearch from "../../Elements/UseSearch/UseSearch";
import SearchBarWithFilter from "../../Elements/SearchBar/SearchBar";
import CardGrid from "../ProductLayout/ProductRow";
import BackButton from "../../Elements/BackButton/BackButton";

// Styled image for brand logo, neat and small, height fixed at 80px
const Img = styled("img")({
  width: "auto",
  height: 80,
  objectFit: "cover",
  margin: "left",
  marginRight: 10,
});

export default function Shop() {
  const { name } = useParams(); // Get the brand name from URL parameters
  // State to hold current product type selection; default to "all"
  const [selection, setSelection] = useState("all");

  // State for search input, initially empty
  const [search, setSearch] = useState("");

  const [brand, setBrand] = useState();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load brand data
  useEffect(() => {
    const FetchBrand = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8000/api/brands/${name}`
        );
        setBrand(res.data);
      } catch (err) {
        console.error("error fetching brand: ", err);
        setError("Failed to load brand information");
      }
    };
    FetchBrand();
  }, [name]);

  // Load products for this brand
  useEffect(() => {
    const loadProducts = async () => {
      if (!name) return;
      
      try {
        setLoading(true);
        const response = await axios.get(
          `http://localhost:8000/api/brands/${name}/products`,
          {
            params: {
              limit: 100,
              type: selection === "all" ? undefined : selection
            }
          }
        );
        setProducts(response.data);
        console.log("Fetched products:", response.data);
      } catch (err) {
        console.error("Failed to load products:", err);
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [name, selection]);

  // Filter products when search or selection changes
  useEffect(() => {
    let filtered = products;

    // Apply search filter
    // if (search.trim()) {
    //   filtered = filtered.filter(product =>
    //     product.name?.toLowerCase().includes(search.toLowerCase()) ||
    //     product.description?.toLowerCase().includes(search.toLowerCase())
    //   );
    // }

    // Apply type filter
    if (selection !== "all") {
      filtered = filtered.filter(product =>
        product.type?.toLowerCase() === selection.toLowerCase()
      );
    }

    setFilteredProducts(filtered);
  }, [products, search, selection]);

  // Handle search functionality
  const handleBrandSearch = async () => {
    if (search.trim()) {
      try {
        const response = await axios.get(
          `http://localhost:8000/api/brands/${name}/search`,
          {
            params: {
              query: search.trim(),
              limit: 100
            }
          }
        );
        
        let searchResults = response.data;
        
        // Apply type filter to search results
        if (selection !== "all") {
          searchResults = searchResults.filter(product =>
            product.type?.toLowerCase() === selection.toLowerCase()
          );
        }
        
        setFilteredProducts(searchResults);
        console.log("Search results:", searchResults);
      } catch (err) {
        console.error("Search failed:", err);
        setError("Search failed");
      }
    } else {
      // If search is empty, show all products (filtered by type)
      setFilteredProducts(products.filter(product =>
        selection === "all" || product.type?.toLowerCase() === selection.toLowerCase()
      ));
    }
  };

  // Handle filter change
  const handleFilterChange = (newSelection) => {
    setSelection(newSelection);
  };

  // Handle clear search
  const handleClearSearch = () => {
    setSearch("");
  };

  if (!brand && loading) {
    return (
      <Box sx={{ padding: 2, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
        <Typography variant="h5">Loading...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ padding: 2 }}>
        <BackButton />
        <Typography variant="h5" color="error" sx={{ mt: 2 }}>
          {error}
        </Typography>
      </Box>
    );
  }

  if (!brand) {
    return (
      <Box sx={{ padding: 2 }}>
        <BackButton />
        <Typography variant="h5" sx={{ mt: 2 }}>
          Brand not found
        </Typography>
      </Box>
    );
  }

  console.log("Current products:", products);
  console.log("Filtered products:", filteredProducts);

  return (
    <Box sx={{ padding: 2 }}>
      {/* Back button for user navigation */}
      <BackButton />

      {/* Brand info section with logo and brand name */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, padding: 2 }}>
        <Img src={brand.img} alt={brand.name} />
        <Typography variant="h4" fontSize={40}>
          {brand.name}
        </Typography>
      </Box>

      {/* Search input and filter selection placed side by side */}
      <SearchBarWithFilter
        search={search}
        setSearch={setSearch}
        selection={selection}
        setSelection={setSelection}
        onSearch={handleBrandSearch}
        onFilterChange={handleFilterChange}
        onClear={handleClearSearch}
      />

      {/* Loading state */}
      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Typography variant="h6">Loading products...</Typography>
        </Box>
      )}

      {/* Products section */}
      {!loading && (
        <>
          {/* Results info */}
          <Box sx={{ mt: 2, mb: 2 }}>
            <Typography variant="h6">
              {search ? (
                `${filteredProducts.length} result${filteredProducts.length !== 1 ? 's' : ''} found for "${search}"`
              ) : (
                `${filteredProducts.length} product${filteredProducts.length !== 1 ? 's' : ''} available${selection !== "all" ? ` in ${selection}` : ""}`
              )}
            </Typography>
          </Box>

          {/* Display the filtered product cards in a grid */}
          {filteredProducts.length === 0 ? (
            <Box sx={{ textAlign: 'center', mt: 4, p: 4 }}>
              <Typography variant="h5" color="text.secondary">
                {search 
                  ? `No products found matching "${search}"${selection !== "all" ? ` in ${selection}` : ""}`
                  : `No ${selection !== "all" ? selection : "products"} available`
                }
              </Typography>
              {search && (
                <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                  Try adjusting your search or filter
                </Typography>
              )}
            </Box>
          ) : (
            <CardGrid
              data={filteredProducts}
              start={0}
              end={filteredProducts.length}
              path="/buy/"
              label="View Details"
            />
          )}
        </>
      )}
    </Box>
  );
}