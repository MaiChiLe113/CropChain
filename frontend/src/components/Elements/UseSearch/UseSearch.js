import axios from "axios";
import { useEffect, useState } from "react";


export default function useSearch({ brandName = null, type = null } = {}) {

   //brands and products data
  const [brands, setBrands] = useState([]);
  const [products, setProducts] = useState([]);

  //products data after filtering and search
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  //number of results
  const [resultCount, setResultCount] = useState(null);
  const [searchPerformed, setSearchPerformed] = useState(false);

  // Initial fetch
   useEffect(() => {
   const fetchInitialData = async () => {
      //for loading screen (if apply later)
      setLoading(true);
      try {
        if (brandName) {
          const res = await axios.get(`http://localhost:8000/api/brands/${brandName}/products`, {
            params: type && type !=="all" ? { type } : {},
          });
          setProducts(res.data);
          setFilteredProducts(res.data);
        } else {
          const [brandsRes, productsRes] = await Promise.all([
            axios.get("http://localhost:8000/api/brands"),
            axios.get("http://localhost:8000/api/products", {
              params: type ? { type } : {},
            }),
          ]);
          setBrands(brandsRes.data);
          setProducts(productsRes.data);
          setFilteredProducts(productsRes.data);
        }
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, [brandName, type]);

  // Search handler
  const handleSearch = async (query) => {
    if (!query || query.trim() === "") {
      //reset to original filtered state
      setFilteredProducts(products);
      setSearchPerformed(false);
      setResultCount(null);
      return;
    }

    setLoading(true);
    try {
      let res;
      if (brandName) {
        res = await axios.get(`http://localhost:8000/api/brands/${brandName}/search`, {
          params: { query },
        });
        setFilteredProducts(res.data);
        setResultCount(res.data.length);
      } else {
        res = await axios.get("http://localhost:8000/api/search", {
          params: { query },
        });
        setBrands(res.data.brands);
        setFilteredProducts(res.data.products);
        setResultCount(res.data.products.length + res.data.brands.length);
      }

      setSearchPerformed(true);
    } catch (err) {
      if (err.response?.status === 404) {
        setFilteredProducts([]);
        setBrands([]);
        setResultCount(0);
        setSearchPerformed(true);
      } else {
        setError(err);
      }
    } finally {
      setLoading(false);
    }
  };

  return {
    brands,
    products,
    filteredProducts,
    loading,
    error,
    resultCount,
    searchPerformed,
    handleSearch,
  };
}
