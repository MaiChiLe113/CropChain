/**
 * - Author: Nguyen Thanh Tai
 * - Student ID: 104808635
 * - File: BackButton.js
 * - description: reuable code for a button that reverse 1 page back
 */
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";

export default function BackButton({ sx, children = "< Back" }) {
  const navigate = useNavigate();
  return (
    <Button variant="text" sx={{ width: "auto" }} onClick={() => navigate(-1)}>
      {children}
    </Button>
  );
}