import React, { useState, useMemo } from "react";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";

import BrandData from "../../../Data/BrandData";
//import Filter from "../../Market/Filter/Filter";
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

  const seller = new ethers.Wallet(SELLER_PRIVATE_KEY);

    const {
      filteredProducts,
      handleSearch,
    } = useSearch(); // no brandId = global search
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
          <Button sx={{ width: "150px" }} onClick={() => Navigate("/product-form")}>
            Add Product
          </Button>
        </Box>

              <SearchBarWithFilter
                search={search}
                setSearch={setSearch}
                selection={selection}
                setSelection={setSelection}
                onSearch={()=>handleSearch(search)}
              />

        <CardGrid data={filteredProducts} path="/product-form/" label="Edit" />
      </Box>
    </Box>
    </>
  );
}