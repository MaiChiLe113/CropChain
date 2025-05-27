import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import Logo from "../images/Logo_1.png";
import PhoneIcon from './icons/phone-icon';
import MailIcon from './icons/mail-icon';
import AddrIcon from './icons/addr-icon';
import FbIcon from './icons/fb-icon';
import TwtIcon from './icons/twt-icon';
import InsIcon from './icons/ins-icon';
import logo from "../images/Logo_2.png"; // t sửa chỗ này nhé

const Footer = () => {
      const theme = useTheme();
  return (
    <Box
      component="footer"
      sx={{
        width: '100%',
        height: '400px',
        padding: '90px 100px',
        flexDirection: 'column',
        alignItems: 'flex-start',
        backgroundColor: '#404A45', // Black-Green
        display: 'flex',
        gap: '10px',
      }}
    >
      {/* Top frame */}
      <Box
        className="frame13"
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '50px',
        }}
      >
        {/* Left Logo and Motto */}
        <Box
          className="frame12"
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '10px',
            width: '226px',
          }}
        >
            <Box
            component="img"
            src={Logo}
            alt="Logo"
            className="group5"
            sx={{
              width: 113,
              height: 36,
              objectFit: "contain",
            }}
          />
          
          <Typography 
            variant='body1'
            sx={{
              width: '212px',
              color: theme.palette.secondary.main,
              fontFamily: theme.typography.fontFamily,
              lineHeight: '20px',
            }}
          >
            An honest and secure solution for a good meal.
          </Typography>
        </Box>

        {/* Contact Details */}
        <Box
          className="frame9"
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'flex-start',
            gap: '20px',
          }}
        >
          {/* Phone */}
          <Box className="frame876" sx={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <PhoneIcon sx={{ width: 40, height: 40 }} />
            <Box className="frame345" sx={{ display: 'flex', flexDirection: 'column', width: '195px' }}>
              <Typography className="label" variant="subtitle2" sx={{ color: theme.palette.primary.main }}>
                Tel.
              </Typography>
              <Typography className="value" sx={{ color: '#FEFAE0', fontSize: '16px', fontWeight: 500 }}>
                +98 (000) - 9630
              </Typography>
            </Box>
          </Box>

          {/* Email */}
          <Box className="frame876" sx={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <MailIcon sx={{ width: 40, height: 40 }} />
            <Box className="frame345" sx={{ display: 'flex', flexDirection: 'column', width: '195px' }}>
              <Typography className="label" variant="subtitle2" sx={{ color: theme.palette.primary.main }}>
                Email
              </Typography>
              <Typography className="value" sx={{ color: '#FEFAE0', fontSize: '16px', fontWeight: 500 }}>
                blockblast@swin.com
              </Typography>
            </Box>
          </Box>

          {/* Address */}
          <Box className="frame876" sx={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <AddrIcon sx={{ width: 40, height: 40 }} />
            <Box className="frame345" sx={{ display: 'flex', flexDirection: 'column', width: '195px' }}>
              <Typography className="label" variant="subtitle2" sx={{ color: theme.palette.primary.main }}>
                Addr.
              </Typography>
              <Typography className="value" sx={{ color: '#FEFAE0', fontSize: '16px', fontWeight: 500 }}>
                80 Duy Tan, Hanoi, Vietnam
              </Typography>
            </Box>
          </Box>

          {/* Social Media */}
          <Box className="frame11" sx={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {[
              { icon: <TwtIcon sx={{ width: 20, height: 20 }} />, url: 'https://x.com/' },
              { icon: <FbIcon sx={{ width: 20, height: 20 }} />, url: 'https://www.facebook.com/' },
              { icon: <InsIcon sx={{ width: 20, height: 20 }} />, url: 'https://www.instagram.com/' },
            ].map((social, index) => (
              <Box
                key={index}
                component="a"
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  display: 'flex',
                  width: '20px',
                  height: '20px',
                  padding: '10px',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: '20px',
                  backgroundColor: '#FEFAE0',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  '&:hover': {
                    transform: 'scale(1.10)',
                    boxShadow: '0px 10px 20px rgba(0, 0, 0, 0.2)',
                  },
                }}
              >
                {social.icon}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Footer;
