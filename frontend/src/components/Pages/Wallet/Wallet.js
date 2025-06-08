/**
 * - Author: Le Mai Chi
 * - Student ID: 105555880
 * - File: Wallet.js
 * - Description: wallet page
 */

// Import functions from react and MUI
import React, { useState } from "react";
import PropTypes from "prop-types";
import { Box, Tabs, Tab, Typography } from "@mui/material";

// Import components for each tab of the wallet page
import Account from "./Account";
import Balance from "./Balance";
import TransactionHistory from "./TransactionHistory";
import Blog from "./Blog";

/*
 * TabPanel is a helper component for rendering the content of each tab.
 * It only displays its children when the current tab value matches its index.
 * The content is wrapped in a Box with padding, and Typography for consistent styling.
 */
function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel" // Accessibility: marks this as a tab panel
      hidden={value !== index} // Only show if the tab is active
      id={`tabpanel-${index}`} // Unique id for each panel
      aria-labelledby={`tab-${index}`} // Links panel to its tab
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

// Define the expected prop types for TabPanel for type checking
TabPanel.propTypes = {
  children: PropTypes.node, // Content to display inside the panel
  index: PropTypes.number.isRequired, // The index of this panel
  value: PropTypes.number.isRequired, // The currently selected tab index
};

/*
 * Wallet is the main component for the wallet page.
 * It displays a tabbed interface with four sections: Balance, History, Blog, and Account.
 */
export default function Wallet() {
  // State to keep track of the currently selected tab
  const [value, setValue] = useState(0);

  // Handler for changing tabs
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  // Labels for each tab
  const tabLabels = ["Balance", "History", "Blog", "Account"];

  return (
    <Box sx={{ display: "flex", width: "100%" }}>
      <Box sx={{ flexGrow: 1 }}>
        {/* Tab navigation bar */}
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
            value={value} // Currently selected tab
            onChange={(event, newValue) => setValue(newValue)} // Change handler
          >
            {/* Render a Tab for each label */}
            {tabLabels.map((label, index) => (
              <Tab key={index} label={label} />
            ))}
          </Tabs>
        </Box>
        {/* Tab content panels, only the active one is shown */}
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