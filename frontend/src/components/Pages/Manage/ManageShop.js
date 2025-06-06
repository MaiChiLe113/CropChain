import Box from "@mui/material/Box";
import ProductsData from "../../../Data/ProductData";
import Filter from "../../Market/Filter/Filter";
import CardGrid from "../../Market/ProductLayout/ProductRow";
import Button from "@mui/material/Button";
import { Grid } from "@mui/material";
import TextField from "@mui/material/TextField";
import BrandData from "../../../Data/BrandData";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";
import Divider from "@mui/material/Divider";
import { data1, data2, data3 } from "../../../Data/ManageData";
import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";

// Styled image for brand logo, neat and small, height fixed at 80px
const Img = styled("img")({
  width: "auto",
  height: 70,
  objectFit: "cover",
  margin: "left",
  marginRight: 10,
});

export default function ManageShop({ id = 1 }) {
  const Navigate = useNavigate();
  // Find the brand info by id from BrandData
  const brand = BrandData.find((b) => b.id === id);

  // State to hold current product type selection; default to "all"
  const [selection, setSelection] = useState("all");

  // State for search input, initially empty
  const [search, setSearch] = useState("");

  // Filter products based on selection and search query
  const filteredData = ProductsData.filter((item) => {
    // Check if product matches the current selection
    const matchesSelection =
      selection === "all"
        ? item.id >= 0 && item.id <= 10
        : item.type === selection && item.id >= 0 && item.id <= 10;

    // Check if product title or shop name includes search text (case-insensitive)
    const matchesSearch =
      (item.title?.toLowerCase() || "").includes(search.toLowerCase()) ||
      (item.shop?.toLowerCase() || "").includes(search.toLowerCase());

    // Return true only if both conditions satisfy
    return matchesSelection && (search === "" || matchesSearch);
  });
  // D3 Chart
  const [currentData, setCurrentData] = useState(data1);
  const svgRef = useRef();
  const containerRef = useRef();
  const [containerWidth, setContainerWidth] = useState(0);

  const margin = { top: 10, right: 30, bottom: 30, left: 50 };
  const height = 400;

  // Track container width
  useEffect(() => {
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    if (containerRef.current) resizeObserver.observe(containerRef.current);
    return () => resizeObserver.disconnect();
  }, []);

  // Draw chart with hover
  useEffect(() => {
    if (!currentData || containerWidth === 0) return;

    const width = containerWidth - margin.left - margin.right;

    const svg = d3
      .select(svgRef.current)
      .attr("viewBox", `0 0 ${containerWidth} ${height}`)
      .attr("preserveAspectRatio", "xMidYMid meet");
    svg.selectAll("*").remove();

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const x = d3
      .scaleTime()
      .domain(d3.extent(currentData, (d) => d.ser1))
      .range([0, width]);

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(currentData, (d) => d.ser2)])
      .range([height - margin.top - margin.bottom, 0]);

    const line = d3
      .line()
      .x((d) => x(d.ser1))
      .y((d) => y(d.ser2));

    // Axes
    g.append("g")
      .attr("transform", `translate(0, ${height - margin.top - margin.bottom})`)
      .call(d3.axisBottom(x).ticks(6).tickFormat(d3.timeFormat("%b %d")));

    g.append("g").call(d3.axisLeft(y).tickFormat((d) => `Ξ${d}`));

    // Draw line
    g.append("path")
      .datum(currentData)
      .attr("fill", "none")
      .attr("stroke", "steelblue")
      .attr("stroke-width", 2.5)
      .attr("d", line);

    // Add tooltip dot
    const focus = g.append("g").style("display", "none");

    focus
      .append("circle")
      .attr("r", 5)
      .attr("fill", "red")
      .attr("stroke", "white")
      .attr("stroke-width", 2);

    // Tooltip box
    const tooltip = d3
      .select(containerRef.current)
      .append("div")
      .style("position", "absolute")
      .style("background", "white")
      .style("padding", "6px 10px")
      .style("border", "1px solid #ccc")
      .style("border-radius", "6px")
      .style("pointer-events", "none")
      .style("font-family", "Gabarito")
      .style("font-size", "14px")
      .style("display", "none")
      .style("z-index", 10);

    // Hover listener
    svg
      .append("rect")
      .attr("transform", `translate(${margin.left}, ${margin.top})`)
      .attr("width", width)
      .attr("height", height - margin.top - margin.bottom)
      .style("fill", "none")
      .style("pointer-events", "all")
      .on("mouseover", () => {
        focus.style("display", null);
        tooltip.style("display", "block");
      })
      .on("mouseout", () => {
        focus.style("display", "none");
        tooltip.style("display", "none");
      })
      .on("mousemove", function (event) {
        const bisectDate = d3.bisector((d) => d.ser1).left;
        const mouseX = d3.pointer(event, this)[0];
        const x0 = x.invert(mouseX);
        const i = bisectDate(currentData, x0, 1);
        const d0 = currentData[i - 1];
        const d1 = currentData[i];
        const d = x0 - d0?.ser1 > d1?.ser1 - x0 ? d1 : d0;

        if (!d) return;

        const xCoord = x(d.ser1);
        const yCoord = y(d.ser2);

        focus.attr("transform", `translate(${xCoord},${yCoord})`);

        tooltip
          .style("left", `${xCoord + margin.left + 10}px`)
          .style("top", `${yCoord + margin.top}px`).html(`
              <strong>Time:</strong> ${d3.timeFormat("%b %d, %H:%M")(
                d.ser1
              )}<br/>
              <strong>ETH:</strong> Ξ${d.ser2}
            `);
      });
  }); //[currentData, containerWidth]);

  return (
    <Box sx={{ padding: 2 }}>
      <Box
        padding={2}
        gap={2}
        justifyContent={"space-between"}
        display={"flex"}
        flexDirection={{ xs: "column", md: "row" }}
      >
        <Typography variant="h4" sx={{ fontSize: 50 }}>
          Manage Your Shop
        </Typography>

        {/* Brand info section with logo and brand name */}
        <Box sx={{ display: "flex", alignItems: "Center", gap: 2 }}>
          <Img src={brand.image} />
          <Typography variant="h4" fontSize={40}>
            {brand.name}
          </Typography>
        </Box>
      </Box>
      <Divider />
      <Box sx={{ display: "flex", alignItems: "Center", gap: 2, padding: 2 }}>
        <Typography variant="h1" fontFamily={"Gabarito"}>
          Your Sales
        </Typography>
      </Box>
      <Box sx={{ p: 2 }}>
        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid item xs={12} sm={4}>
            <Button
              fullWidth
              variant="contained"
              onClick={() => setCurrentData(data1)}
            >
              Today
            </Button>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Button
              fullWidth
              variant="contained"
              onClick={() => setCurrentData(data2)}
            >
              This Week
            </Button>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Button
              fullWidth
              variant="contained"
              onClick={() => setCurrentData(data3)}
            >
              This Month
            </Button>
          </Grid>
        </Grid>

        <Box
          ref={containerRef}
          sx={{ position: "relative", width: "100%", height: "auto" }}
        >
          <svg ref={svgRef} style={{ width: "100%", height: height }}></svg>
        </Box>
      </Box>
      <Divider />
      <Box>
        <Box sx={{ display: "flex", alignItems: "Center", gap: 2, padding: 2 }}>
          <Typography variant="h1" fontFamily={"gabarito"}>
            Your Products
          </Typography>
          <Button
            sx={{ width: "150px" }}
            onClick={() => Navigate("/product-form")}
          >
            Add Product
          </Button>
        </Box>
        {/* Search input and filter selection placed side by side */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            width: "auto",
            marginBottom: 2,
            gap: 2,
            flexDirection: { xs: "column", md: "row" },
          }}
        >
          <Box sx={{ flexGrow: 1 }}>
            {/* Search field to filter products by name or shop */}
            <TextField
              placeholder="Search for products, shops"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Box>

          {/* Filter component to choose product type */}
          <Filter selection={selection} setSelection={setSelection} />
        </Box>

        {/* Display the filtered product cards in a grid */}
        <CardGrid data={filteredData} path="/product-form/" label="Edit" />
      </Box>
    </Box>
  );
}
