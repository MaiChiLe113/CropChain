import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import { data1, data2, data3 } from "../../Data/WalletData";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Chip,
  Button,
} from "@mui/material";

function StatCard({ title, amount, change, isPositive }) {
  return (
    <Paper elevation={3} sx={{ borderRadius: 3, p: 2, height: "100%" }}>
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={8}>
          <Typography variant="body2" sx={{ mb: 2, color: "#295331", fontWeight: "bold", fontFamily: 'Gabarito' }}>
            {title}
          </Typography>
          <Typography variant="h3" fontWeight="bold" color="primary" sx={{ mb: 2, fontFamily: 'Gabarito' }}>
            {amount}
          </Typography>
        </Grid>
        <Grid item xs={4} textAlign="right">
          <Chip
            label={`${isPositive ? "↑" : "↓"} ${change}%`}
            sx={{
              backgroundColor: isPositive ? "#E6F4EA" : "#FDECEA",
              color: isPositive ? "#1A7F37" : "#D32F2F",
              fontWeight: 500,
              fontSize: "0.85rem",
            }}
          />
        </Grid>
      </Grid>
    </Paper>
  );
}

function FinanceSummary() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        <Grid item xs={12} sm={12} md={6}>
          <StatCard title="Balance" amount="ETH 915" change="12.5" isPositive />
        </Grid>
        <Grid item xs={12} sm={12} md={6}>
          <StatCard title="Incomes" amount="ETH 1200" change="27" isPositive />
        </Grid>
        <Grid item xs={12} sm={12} md={6}>
          <StatCard title="Expenses" amount="ETH 285" change="23.75" isPositive={false} />
        </Grid>
      </Grid>
    </Box>
  );
}

export default function Balance() {
  const [currentData, setCurrentData] = useState(data1);
  const svgRef = useRef();
  const containerRef = useRef();
  const [containerWidth, setContainerWidth] = useState(0);

  const margin = { top: 10, right: 30, bottom: 30, left: 50 };
  const height = 400;

  // Track container width
  useEffect(() => {
    const resizeObserver = new ResizeObserver(entries => {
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

    const svg = d3.select(svgRef.current)
      .attr("viewBox", `0 0 ${containerWidth} ${height}`)
      .attr("preserveAspectRatio", "xMidYMid meet");
    svg.selectAll("*").remove();

    const g = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);

    const x = d3.scaleTime()
      .domain(d3.extent(currentData, d => d.ser1))
      .range([0, width]);

    const y = d3.scaleLinear()
      .domain([0, d3.max(currentData, d => d.ser2)])
      .range([height - margin.top - margin.bottom, 0]);

    const line = d3.line()
      .x(d => x(d.ser1))
      .y(d => y(d.ser2));

    // Axes
    g.append("g")
      .attr("transform", `translate(0, ${height - margin.top - margin.bottom})`)
      .call(d3.axisBottom(x).ticks(6).tickFormat(d3.timeFormat("%b %d")));

    g.append("g").call(d3.axisLeft(y).tickFormat(d => `Ξ${d}`));

    // Draw line
    g.append("path")
      .datum(currentData)
      .attr("fill", "none")
      .attr("stroke", "steelblue")
      .attr("stroke-width", 2.5)
      .attr("d", line);

    // Add tooltip dot
    const focus = g.append("g").style("display", "none");

    focus.append("circle")
      .attr("r", 5)
      .attr("fill", "red")
      .attr("stroke", "white")
      .attr("stroke-width", 2);

    // Tooltip box
    const tooltip = d3.select(containerRef.current)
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
    svg.append("rect")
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
        const bisectDate = d3.bisector(d => d.ser1).left;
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
          .style("top", `${yCoord + margin.top}px`)
          .html(`
            <strong>Time:</strong> ${d3.timeFormat("%b %d, %H:%M")(d.ser1)}<br/>
            <strong>ETH:</strong> Ξ${d.ser2}
          `);
      });
  }, [currentData, containerWidth]);

  return (
    <>
      <Box sx={{ p: 2 }}>
        <Typography variant="h3" sx={{ mb: 2, color: "#295331", fontWeight: "bold", fontFamily: "Gabarito" }}>
          Your Financial Overview
        </Typography>
        <FinanceSummary />
      </Box>

      <Box sx={{ p: 2 }}>
        <Typography variant="h4" sx={{ mb: 2 }}>
          Balance Analytics
        </Typography>

        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid item xs={12} sm={4}>
            <Button fullWidth variant="contained" onClick={() => setCurrentData(data1)}>
              Today
            </Button>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Button fullWidth variant="contained" onClick={() => setCurrentData(data2)}>
              This Week
            </Button>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Button fullWidth variant="contained" onClick={() => setCurrentData(data3)}>
              This Month
            </Button>
          </Grid>
        </Grid>

        <Box ref={containerRef} sx={{ position: "relative", width: "100%", height: "auto" }}>
          <svg ref={svgRef} style={{ width: "100%", height: height }}></svg>
        </Box>
      </Box>
    </>
  );
}
