import React, { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import * as d3 from "d3";
import { data1, data2, data3 } from "../../Data/WalletData";
import { Box, Typography, Paper, Grid, Chip, Button } from "@mui/material";
import Balance from "./Balance";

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

export default function Wallet() {
  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  }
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
        <Tab label="Balance" {...a11yProps(0)} />
        <Tab label="History" {...a11yProps(1)} />
        <Tab label="Trace History" {...a11yProps(2)} />
        <Tab label="Item Four" {...a11yProps(3)} />
      </Tabs>


      <TabPanel value={value} index={0}>
        <Balance />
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
