/**
 * - Author: Nguyen Duc Nam
 * - Student ID: 105544406
 * - File: Update status.js
 * - Description: update the location of the product through the supply chain
 */
import React, { useState, useEffect } from "react";
import {
  Box,
  TextField,
  MenuItem,
  Button,
  Typography,
  useTheme,
  useMediaQuery,
  styled,
} from "@mui/material";
import steps from "../../../Data/SupplyData";
import BackButton from "../../Elements/BackButton/BackButton";
import ProductsData from "../../../Data/ProductData";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { ethers } from "ethers";
import { TRACE_ABI, TRACE_ADDRESS } from "../../../constants/traceConstant";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useParams } from "react-router-dom";

// Define a CSS keyframes animation for a pulsing effect
const pulseAnimation = `
@keyframes pulse {
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.2); opacity: 0.6; }
  100% { transform: scale(1); opacity: 1; }
}
`;

// Inject the animation into the document head if running in the browser
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.innerHTML = pulseAnimation;
  document.head.appendChild(style);
}

// Main component for updating the product status
export default function UpdateStatus() {
  // State for the selected step, date, and location

  // Theme and responsive breakpoint hooks
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("lg"));
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [stepIndex, setStepIndex] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("");
  const [steps, setSteps] = useState([]);
  //const item = ProductsData.find((product) => product.id === Number(id));

  // The current step index (hardcoded to 6 for now)
  const currentStep = 6;

  // Create image style
  const Img = styled("img")({
    width: "100%",
    height: "100%",
    objectFit: "cover", // Ensures proper scaling
    margin: "auto",
    display: "flex",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const apiData = await axios.get(
          `http://localhost:8000/api/products/${id}`
        );
        setItem(apiData.data);

        const provider = new ethers.BrowserProvider(window.ethereum);
        const contract = new ethers.Contract(
          TRACE_ADDRESS,
          TRACE_ABI,
          provider
        );
        const count = await contract.getTraceCount(id);
        const traceSteps = [];
        for (let i = 0; i < count; i++) {
          const [location, status, time] = await contract.getTraceStep(id, i);
          traceSteps.push({
            label: status,
            location: location,
            date: new Date(Number(time) * 1000).toLocaleString(),
          });
        }
        setSteps(traceSteps);
      } catch (error) {
        console.error("error fetching product: ", error);
      }
    };
    fetchData();
  }, [id]);

  // Handle form submission: validate and call onUpdate prop
  const handleSubmit = async () => {
    //if (stepIndex === "" || !date || !location) return;
    if (!status || !date || !location) {
      alert("Please fill in all fields.");
      return;
    }

    const timestamp = Math.floor(new Date(date).getTime() / 1000);
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contract = new ethers.Contract(TRACE_ADDRESS, TRACE_ABI, signer);

    const tx = await contract.addTraceStep(id, location, status, timestamp);
    await tx.wait();

    console.log("Transaction successful!");

    const count = await contract.getTraceCount(id);
    const lastStepIndex = count - 1;

    const [loc, stat, time] = await contract.getTraceStep(id, lastStepIndex);

    console.log("Information just pushed to blockchain:");
    console.log("Location:", loc);
    console.log("Status:", stat);
    console.log("Timestamp:", time);
    console.log(
      "Date (local):",
      new Date(Number(time) * 1000).toLocaleString()
    );

    alert(
      "Product traceability information updated to blockchain successfully!"
    );

    //onUpdate(stepIndex, { date, location, status });
    //setStepIndex("");
    setStatus("");
    setDate("");
    setLocation("");
  };

  if (!item) {
    return (
      <Box sx={{ p: 10, textAlign: "center" }}>
        <Typography fontSize={40} color="textSecondary">
          Opps! This product does not exist.
        </Typography>
        <BackButton sx={{ width: "auto", mt: 2 }} />
      </Box>
    );
  }

  return (
    <>
      <BackButton sx={{ width: "auto" }} />
      <Typography
        className="Title"
        variant="h4"
        fontSize={40}
        sx={{ textAlign: "center" }}
      >
        Update Product Status
      </Typography>

      {/* Stepper visualization of the supply chain steps */}
      <Box
        sx={{
          width: "100%",
          overflowX: "none",
          p: 3,
          minHeight: "40vh",
          left: "5vw",
        }}
      >
        <Box
          sx={{
            alignItems: "center",
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
          margin={4}
        >
          <Box
            maxWidth={250}
            maxHeight={250}
            p={1}
            borderRadius={5}
            border="1px solid #89B35C"
          >
            <Img src={item.img} fit="contain" />
          </Box>
          <Box>
            <Typography variant="h5" fontSize={30}>
              {item.name}
            </Typography>
            <Typography variant="h6" fontSize={20}>
              {item.type}
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            display: isSmallScreen ? "block" : "flex",
            flexDirection: isSmallScreen ? "column" : "row",
            alignItems: "center",
            justifyContent: "center",
            mt: 4,
            gap: 2,
          }}
        >
          {/* Render each step in the supply chain */}
          {steps.map((step, index) => (
            <React.Fragment key={index}>
              <Box sx={{ textAlign: "center", minWidth: 64 }}>
                {/* Completed or current steps */}
                {index <= currentStep ? (
                  <>
                    {/* Step icon */}
                    <Box
                      sx={{
                        backgroundColor: theme.palette.primary.main,
                        borderRadius: "50%",
                        p: 1,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#fff",
                        width: 32,
                        height: 32,
                        mb: 1,
                      }}
                    >
                      {step.icon}
                    </Box>
                    {/* Step label */}
                    <Typography fontWeight="bold">{step.label}</Typography>
                    {/* Step date, if present */}
                    {step.date && (
                      <Typography variant="body2" color="textSecondary">
                        {step.date}
                      </Typography>
                    )}
                    {/* Step location, if present */}
                    {step.location && (
                      <Typography variant="body2" color="textSecondary">
                        {step.location}
                      </Typography>
                    )}
                  </>
                ) : index === currentStep + 1 ? (
                  // Next step: show a pulsing placeholder
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      backgroundColor: "#ccc",
                      mb: 1,
                      mx: "auto",
                      animation: "pulse 1.2s infinite ease-in-out",
                    }}
                  />
                ) : null}
              </Box>

              {/* Connector line between steps */}
              {index < steps.length - 1 && index < currentStep + 1 && (
                <Box
                  sx={{
                    height: isSmallScreen ? 24 : 3,
                    width: isSmallScreen ? 3 : 40,
                    backgroundColor:
                      index >= currentStep
                        ? "#ccc"
                        : theme.palette.primary.main,
                    mx: isSmallScreen ? "auto" : 1,
                    my: isSmallScreen ? 1 : "auto",
                    borderRadius: 1,
                  }}
                />
              )}
            </React.Fragment>
          ))}
        </Box>
      </Box>

      {/* Form for updating the status of a step */}
      <Box sx={{ maxWidth: 400, mx: "auto", mt: 5, minHeight: "60vh" }}>
        {/* Dropdown to select which milestone to update */}
        {/* <TextField
          select
          label="Select Milestone"
          value={stepIndex}
          onChange={(e) => setStepIndex(Number(e.target.value))}
          fullWidth
          margin="normal"
        >
          {steps.map((step, index) => (
            <MenuItem key={index} value={index}>
              {step.label}
            </MenuItem>
          ))}
        </TextField> */}

        {/* Date input */}
        {/* <TextField
          label="Date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          fullWidth
          margin="normal"
          InputLabelProps={{ shrink: true }}
        /> */}

        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DateTimePicker
            label="Status Date And Time"
            value={date}
            onChange={(newValue) => setDate(newValue)}
            renderInput={(params) => <TextField {...params} fullWidth />}
          />
        </LocalizationProvider>

        {/* Location input */}
        <TextField
          label="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          fullWidth
          margin="normal"
        />

        <TextField
          label="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          fullWidth
          margin="normal"
        />

        {/* Submit button */}
        <Button
          variant="contained"
          color="primary"
          fullWidth
          onClick={handleSubmit}
          sx={{ mt: 2 }}
        >
          Update Status
        </Button>
      </Box>
    </>
  );
}
