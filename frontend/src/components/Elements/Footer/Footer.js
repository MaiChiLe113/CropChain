/**
 * - Author: Tran Minh Hai
 * - Student ID: 105550542
 * - File: Footer.js
 * - Description: footer component
 */
import React from "react";
import { Box, Typography, useTheme, Grid, useMediaQuery } from "@mui/material";
import PhoneIcon from "../../../images/icons/phone-icon";
import MailIcon from "../../../images/icons/mail-icon";
import AddrIcon from "../../../images/icons/addr-icon";
import FbIcon from "../../../images/icons/fb-icon";
import TwtIcon from "../../../images/icons/twt-icon";
import InsIcon from "../../../images/icons/Ins-icon";
import logo from "../../../images/Logo_2.png";

const Footer = () => {
  const theme = useTheme();

  //Style for social media icons
  const iconStyle = {
    width: 20,
    height: 20,
    flexShrink: 0,
    aspectRatio: "1 / 1",
  };

  //style for external link to social media pages
  const linkStyle = {
    display: "flex",
    width: 40,
    height: 40,
    borderRadius: "50%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.palette.secondary.main,
    transition: "transform 0.2s ease",
    "&:hover": {
      transform: "scale(1.1)",
      boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.2)",
    },
  };

  return (
    //The footer box containing grid layout
    <Box
      component="footer"
      sx={{
        width: "100%",
        height: "auto",
        backgroundColor: "#404A45", // Black-Green
        py: 10,
        px: { xs: 4, md: 10 },
        alignItems: "flex-start",
        display: "flex",
      }}
    >
      {/* Declare grid using, change spacing for gaps between grids */}
      <Grid
        container
        spacing={10}
        alignItems="flex-start"
        justifyContent={"space-between"}
      >
        {/*  Logo and Motto */}
        <Grid item sm={12} md={4} lg={4} xl={4}>
          {/* Box is the grid item containing both logo and motto */}
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "2",
            }}
          >
            {/* Logo */}
            <Box
              src={logo}
              component="img"
              alt="Logo"
              sx={{
                width: 113,
                height: 36,
                objectFit: "contain",
              }}
            />

            {/* motto */}
            <Typography
              variant="body1"
              sx={{
                width: "212px",
                color: theme.palette.secondary.main,
                fontFamily: theme.typography.fontFamily,
                lineHeight: "20px",
              }}
            >
              An honest and secure solution for a good meal.
            </Typography>
          </Box>
        </Grid>

        {/* Contact details + social media */}
        <Grid item sm={12} md={7} lg={7} xl={7}>
          {/* This box is a grid item, containing 4 boxes: Phone, Email, Address, and Social Medias */}
          <Box
            className="frame9"
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "3",
            }}
          >
            {/* Phone */}
            <Box
              className="frame876"
              sx={{ display: "flex", alignItems: "center", gap: "10px" }}
            >
              <PhoneIcon sx={{ width: 40, height: 40 }} />
              <Box
                className="frame345"
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  width: "195px",
                }}
              >
                <Typography
                  className="label"
                  variant="subtitle2"
                  sx={{ color: theme.palette.primary.main }}
                >
                  Tel.
                </Typography>
                <Typography
                  className="value"
                  variant="body1"
                  sx={{ color: theme.palette.secondary.main }}
                >
                  +98 (000) - 9630
                </Typography>
              </Box>
            </Box>

            {/* Email */}
            <Box
              className="frame876"
              sx={{ display: "flex", alignItems: "center", gap: "10px" }}
            >
              <MailIcon sx={{ width: 40, height: 40 }} />
              <Box
                className="frame345"
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  width: "195px",
                }}
              >
                <Typography
                  className="label"
                  variant="subtitle2"
                  sx={{ color: theme.palette.primary.main }}
                >
                  Email
                </Typography>
                <Typography
                  className="value"
                  variant="body1"
                  sx={{ color: theme.palette.secondary.main }}
                >
                  blockblast@swin.com
                </Typography>
              </Box>
            </Box>

            {/* Address */}
            <Box
              className="frame876"
              sx={{ display: "flex", alignItems: "center", gap: "10px" }}
            >
              <AddrIcon sx={{ width: 40, height: 40 }} />
              <Box
                className="frame345"
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  width: "195px",
                }}
              >
                <Typography
                  className="label"
                  variant="subtitle2"
                  sx={{ color: theme.palette.primary.main }}
                >
                  Addr.
                </Typography>
                <Typography
                  className="value"
                  variant="body1"
                  sx={{ color: theme.palette.secondary.main }}
                >
                  80 Duy Tan, Hanoi, Vietnam
                </Typography>
              </Box>
            </Box>

            {/* Social Medias, this box contains 3 small boxes for each social media platform */}
            <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
              {/* X or Twitter */}
              <Box
                component="a"
                href="https://x.com/"
                target="_blank"
                rel="noopener noreferrer"
                sx={linkStyle}
              >
                <TwtIcon sx={iconStyle} />
              </Box>

              {/* facebook */}
              <Box
                component="a"
                href="https://facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                sx={linkStyle}
              >
                <FbIcon sx={iconStyle} />
              </Box>

              {/* instagram */}
              <Box
                component="a"
                href="https://instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                sx={linkStyle}
              >
                <InsIcon sx={iconStyle} />
              </Box>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Footer;
