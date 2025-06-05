import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";

export default function BackButton({ sx, children = "< Back" }) {
  const navigate = useNavigate();
  return (
    <Button variant="text" sx={sx} onClick={() => navigate(-1)}>
      {children}
    </Button>
  );
}