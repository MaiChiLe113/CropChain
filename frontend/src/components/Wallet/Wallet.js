import React, { useState } from "react";
import PropTypes from "prop-types";
import {
  Box,
  Tabs,
  Tab,
  Typography,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import Balance from "./Balance";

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
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useTheme();
  const isMdDown = useMediaQuery(theme.breakpoints.down("md"));

  const handleChange = (event, newValue) => {
    setValue(newValue);
    setDrawerOpen(false); // Close drawer on selection
  };

  const tabLabels = ["Balance", "History", "Trace History", "Item Four"];

  return (
    <Box sx={{ flexGrow: 1, bgcolor: "background.paper", display: "flex", minHeight: "100vh", position: "relative" }}>
      {isMdDown ? (
        <>
          <Button
            variant="contained"
            onClick={() => setDrawerOpen(true)}
            sx={{ position: "absolute", top: 16, right: 16, zIndex: 1000, width: '150px' }}
          >
            Pages
          </Button>

          <Drawer
            anchor="right"
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
          >
            <List sx={{ width: 250 }}>
              {tabLabels.map((label, index) => (
                <ListItem key={label} disablePadding>
                  <ListItemButton onClick={() => handleChange(null, index)}>
                    <ListItemText primary={label} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Drawer>
        </>
      ) : (
        <Tabs
          orientation="vertical"
          variant="scrollable"
          value={value}
          onChange={handleChange}
          aria-label="Vertical tabs"
          sx={{ borderRight: 1, borderColor: "divider", backgroundColor: "#295331" }}
        >
          {tabLabels.map((label, index) => (
            <Tab key={index} label={label} />
          ))}
        </Tabs>
      )}

      <Box sx={{ flexGrow: 1 }}>
        <TabPanel value={value} index={0}>
          <Balance />
        </TabPanel>
        <TabPanel value={value} index={1}>
          <Typography variant="h6">Your Purchase History</Typography>
          <Typography>You haven't made any purchases yet.</Typography>
        </TabPanel>
        <TabPanel value={value} index={2}>
          <Typography variant="h6">Your Trace History</Typography>
          <Typography>No trace records available.</Typography>
        </TabPanel>
        <TabPanel value={value} index={3}>
          <Typography variant="h6">Feature Coming Soon</Typography>
          <Typography>We're working on something exciting for this section!</Typography>
        </TabPanel>
      </Box>
    </Box>
  );
}
