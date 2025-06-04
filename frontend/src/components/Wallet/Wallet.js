import React, { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import * as d3 from "d3";
import { data1, data2, data3 } from "../../Data/WalletData";

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`vertical-tabpanel-${index}`}
      aria-labelledby={`vertical-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `vertical-tab-${index}`,
    "aria-controls": `vertical-tabpanel-${index}`,
  };
}

export default function VerticalTabs() {
  const [value, setValue] = useState(0);
  const svgRef = useRef();

  const margin = { top: 10, right: 30, bottom: 30, left: 50 };
  const width = 460 - margin.left - margin.right;
  const height = 400 - margin.top - margin.bottom;

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  useEffect(() => {
    const svg = d3
      .select(svgRef.current)
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Append axis groups once
    svg.append("g").attr("class", "myXaxis").attr("transform", `translate(0, ${height})`);
    svg.append("g").attr("class", "myYaxis");

    updateChart(data1);
  }, []);

  const updateChart = (data) => {
    if (!Array.isArray(data)) {
      console.error("Invalid data passed to updateChart:", data);
      return;
    }

    const svg = d3.select(svgRef.current).select("g");

    const x = d3
      .scaleLinear()
      .domain([0, d3.max(data, (d) => d.ser1)])
      .range([0, width]);

    const y = d3
      .scaleLinear()
      .domain([0, d3.max(data, (d) => d.ser2)])
      .range([height, 0]);

    svg.select(".myXaxis")
      .transition()
      .duration(1000)
      .call(d3.axisBottom(x));

    svg.select(".myYaxis")
      .transition()
      .duration(1000)
      .call(d3.axisLeft(y));

    const line = d3
      .line()
      .x((d) => x(d.ser1))
      .y((d) => y(d.ser2));

    const u = svg.selectAll(".lineTest").data([data]);

    u.enter()
      .append("path")
      .attr("class", "lineTest")
      .merge(u)
      .transition()
      .duration(1000)
      .attr("d", line)
      .attr("fill", "none")
      .attr("stroke", "steelblue")
      .attr("stroke-width", 2.5);
  };

  return (
    <Box sx={{ flexGrow: 1, bgcolor: "background.paper", display: "flex", minHeight: "100vh" }}>
      <Tabs
        orientation="vertical"
        variant="scrollable"
        value={value}
        onChange={handleChange}
        aria-label="Vertical tabs"
        sx={{ borderRight: 1, borderColor: "divider", backgroundColor: "#295331" }}
      >
        <Tab label="Your Balance" {...a11yProps(0)} />
        <Tab label="Purchase Histor" {...a11yProps(1)} />
        <Tab label="Trace History" {...a11yProps(2)} />
        <Tab label="Item Four" {...a11yProps(3)} />
      </Tabs>

      <TabPanel value={value} index={0}>
        <div style={{ padding: 20 }}>
          <h2>Your Balance</h2>
          <div style={{ marginBottom: 10 }}>
            <button onClick={() => updateChart(data1)}>Today</button>
            <button onClick={() => updateChart(data2)}>This Week</button>
            <button onClick={() => updateChart(data3)}>This Month</button>
          </div>
          <svg ref={svgRef}></svg>
        </div>
      </TabPanel>

      <TabPanel value={value} index={1}>
        <div style={{ padding: 20 }}>
          <h2>Your Purchase History</h2>
          <p>You haven't made any purchases yet.</p>
          {/* Replace the above line with a component or data list when available */}
        </div>
      </TabPanel>

      <TabPanel value={value} index={2}>
        <div style={{ padding: 20 }}>
          <h2>Your Trace History</h2>
          <p>No trace records available.</p>
          {/* Replace the above line with a table or visualizer when data is ready */}
        </div>
      </TabPanel>

      <TabPanel value={value} index={3}>
        <div style={{ padding: 20 }}>
          <h2>Feature Coming Soon</h2>
          <p>We're working on something exciting for this section!</p>
        </div>
      </TabPanel>

    </Box>
  );
}
