/**
 * - Author: Le Mai Chi
 * - Student ID: 105555880
 * - File: Account.js
 * - Description: account tab in wallet page
 */
import React from "react";
import {
  Box,
  Typography,
  Avatar,
  IconButton,
  Button,
  Stack,
  Divider,
  Tooltip,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import QrCode2Icon from "../../../images/QRtoGit.png";
import avatar from "../../../images/avatar.jpg";

import { Link } from "react-router-dom";

export default function Account() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const walletAddress = "0x45742fb7784c9b83ad776951be8d0e6c4cbbc5f0";

  const handleCopy = () => {
    navigator.clipboard.writeText(walletAddress);
  };

  return (
    <Box
      sx={{
        maxWidth: 420,
        margin: "auto",
        mt: 4,
        p: 3,
        bgcolor: "background.paper",
        borderRadius: 3,
        boxShadow: 3,
        textAlign: "center",
      }}
    >
      {/* Avatar */}
      <Avatar
        src={avatar}
        sx={{ width: 64, height: 64, margin: "0 auto", mb: 2 }}
      />

      {/* Account Name */}
      <Typography
        variant="h3"
        fontWeight="bold"
        gutterBottom
        fontFamily={"Gabarito"}
      >
        Cardi B
      </Typography>

      {/* Wallet Address */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="center"
        spacing={1}
      >
        <Typography
          variant="body2"
          sx={{
            wordBreak: "break-all",
            fontFamily: "monospace",
          }}
        >
          {walletAddress.slice(0, 6)}...{walletAddress.slice(-6)}
        </Typography>
        <Tooltip title="Copy address">
          <IconButton size="small" onClick={handleCopy}>
            <ContentCopyIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Stack>

      <Divider sx={{ my: 2 }} />

      {/* QR Code */}
      <Box
        component={Link}
        to="https://github.com/COS30049-SUVHN/group-project-may-2025-gr6/tree/main/frontend"
        target="_blank"
      >
        <Box
          component="img"
          src={QrCode2Icon}
          alt="QR Code"
          sx={{
            width: isMobile ? 180 : 220,
            height: isMobile ? 180 : 220,
            mx: "auto",
            mb: 2,
            borderRadius: 2,
            border: "2px solid #ccc",
          }}
        />
      </Box>

      {/* Full address */}
      <Typography
        variant="caption"
        sx={{
          wordBreak: "break-all",
          fontFamily: "monospace",
          mb: 3,
          display: "block",
        }}
      >
        Wallet address: {walletAddress}
      </Typography>

      {/* Buttons */}
      <Stack spacing={2}>
        <Button variant="outlined" fullWidth>
          Import a new Wallet
        </Button>
        <Button variant="outlined" fullWidth>
          Show Secret Recovery Phrase
        </Button>
      </Stack>
    </Box>
  );
}
