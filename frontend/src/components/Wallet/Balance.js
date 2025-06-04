import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import { data1, data2, data3 } from "../../Data/WalletData";
import { Box, Typography, Paper, Grid, Chip, Button } from "@mui/material";

function StatCard({ title, amount, change, isPositive }) {
  return (
    <Paper elevation={3} sx={{ borderRadius: 3, p: 2, height: "100%" }}>
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={8}>
          <Typography
            variant="body2"
            color="textSecondary"
            sx={{
              mb: 2,
              color: "#295331",
              fontFamily: "Garabito, sans-serif",
              fontWeight: "bold",
            }}
          >
            {title}
          </Typography>
          <Typography
            variant="h3"
            fontWeight="bold"
            color="primary"
            sx={{ mb: 2, fontFamily: "Garabito, sans-serif" }}
          >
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

  const margin = { top: 10, right: 30, bottom: 30, left: 50 };
  const width = 460 - margin.left - margin.right;
  const height = 400 - margin.top - margin.bottom;

  useEffect(() => {
    const svg = d3
      .select(svgRef.current)
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom);

    svg.selectAll("*").remove();

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    g.append("g").attr("class", "myXaxis").attr("transform", `translate(0, ${height})`);
    g.append("g").attr("class", "myYaxis");

    g.append("path")
      .attr("class", "lineTest")
      .attr("fill", "none")
      .attr("stroke", "steelblue")
      .attr("stroke-width", 2.5);
  }, []);

  useEffect(() => {
    if (!currentData || currentData.length === 0) return;

    const svg = d3.select(svgRef.current).select("g");

    const x = d3
      .scaleLinear()
      .domain([0, d3.max(currentData, (d) => d.ser1)])
      .range([0, width]);

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(currentData, (d) => d.ser2)])
      .range([height, 0]);

    svg.select(".myXaxis").transition().duration(1000).call(d3.axisBottom(x));
    svg.select(".myYaxis").transition().duration(1000).call(d3.axisLeft(y));

    const line = d3
      .line()
      .x((d) => x(d.ser1))
      .y((d) => y(d.ser2));

    svg.select(".lineTest")
      .datum(currentData)
      .transition()
      .duration(1000)
      .attr("d", line);
  }, [currentData]);

  return (
    <>
      <Box sx={{ p: 2 }}>
        <Typography
          variant="h3"
          sx={{ mb: 2, color: "#295331", fontFamily: "Garabito, sans-serif", fontWeight: "bold" }}
        >
          Your Financial Overview
        </Typography>
        <FinanceSummary />
      </Box>
      <Box sx={{ p: 2 }}>
        <Typography variant="h4" sx={{ mb: 2 }}>
          Balance Analytics
        </Typography>
        <Box sx={{ marginBottom: 2, display: "flex", gap: 2 }}>
          <Button variant="contained" color="primary" onClick={() => setCurrentData(data1)}>
            Today
          </Button>
          <Button variant="contained" color="primary" onClick={() => setCurrentData(data2)}>
            This Week
          </Button>
          <Button variant="contained" color="primary" onClick={() => setCurrentData(data3)}>
            This Month
          </Button>
        </Box>
        <svg ref={svgRef}></svg>
      </Box>
    </>
  );
}
