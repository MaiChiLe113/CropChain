/**
 * - Author: Le Mai Chi
 * - Student ID: 105555880
 * - File: Wallet.js
 * - Description: wallet page
 */
import React, { useState } from "react";
import PropTypes from "prop-types";
import { Box, Tabs, Tab, Typography } from "@mui/material";

import Account from "./Account";
import Balance from "./Balance";
import TransactionHistory from "./TransactionHistory";
import Blog from "./Blog";



function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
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

export default function Wallet() {
  const [value, setValue] = useState(0);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };


  const tabLabels = ["Balance", "History", "Blog", "Account"];

  return (
    <Box sx={{ display: "flex", width: "100%" }}>
      <Box sx={{ flexGrow: 1 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            backgroundColor: "#295331",
          }}
        >
          <Tabs
            display="flex"
            orientation="horizontal"
            value={value}
            onChange={(event, newValue) => setValue(newValue)}
          >
            {tabLabels.map((label, index) => (
              <Tab key={index} label={label} />
            ))}
          </Tabs>
        </Box>
        <TabPanel value={value} index={0}>
          <Balance />
        </TabPanel>
        <TabPanel value={value} index={1}>
          <TransactionHistory />
        </TabPanel>
        <TabPanel value={value} index={2}>
          <Blog />
        </TabPanel>
        <TabPanel value={value} index={3}>
          <Account />
        </TabPanel>
      </Box>
    </Box>
  );
}
