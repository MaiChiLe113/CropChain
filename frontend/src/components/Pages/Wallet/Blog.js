/**
 * - Author: Le Mai Chi
 * - Student ID: 105555880
 * - File: Blog.js
 * - Description: Blog tab in wallet page
 */

// Import react and MUI components
import * as React from 'react';
import { Box, Typography, Avatar, Card, CardContent, CardMedia, Grid, Chip } from '@mui/material';
import { styled } from '@mui/material/styles';


// Data for the blog post
const blogPost = {
  img: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80',
  tag: 'Blockchain & Agriculture',
  title: 'Benefits of Using Ethereum (ETH) in E-Agriculture Products',
  description:
    'Ethereum offers secure, fast, and borderless transactions for e-agriculture markets. It empowers farmers and buyers by reducing fees, enhancing transparency, and enabling smart contract automation.',
  content: [
    {
      heading: '1. Borderless Payments',
      text: 'ETH allows for global transactions without the need for currency exchange or bank intermediaries. This supports direct trade between farmers and buyers from any location.'
    },
    {
      heading: '2. Faster Settlements',
      text: 'Payments using ETH settle within minutes, which speeds up purchase cycles and ensures farmers receive funds promptly.'
    },
    {
      heading: '3. Lower Transaction Fees',
      text: 'Using ETH (especially on Layer 2 networks) reduces the costs typically associated with banks, payment processors, and currency conversion.'
    },
    {
      heading: '4. Smart Contracts',
      text: 'Automate payments, verify deliveries, and enforce agreements without third-party oversight. Smart contracts bring trust and efficiency to agri-trade.'
    },
    {
      heading: '5. Transparency & Traceability',
      text: 'Blockchain records provide transparent tracking of product origins, quality certifications, and payment history.'
    },
    {
      heading: '6. Financial Inclusion',
      text: 'ETH gives farmers in underbanked areas access to global markets and capital through mobile wallets.'
    },
    {
      heading: '7. Security & Control',
      text: 'Funds and data are secured through cryptographic methods, giving users full control of their digital assets.'
    },
    {
      heading: '8. Micro-Incentives & Eco Rewards',
      text: 'Use tokens or NFTs to reward sustainable farming or eco-friendly practices with real market value.'
    }
  ],
  author: {
    name: 'AgriChain Insights',
    avatar: 'https://i.pravatar.cc/100?img=65',
    date: 'June 5, 2025',
  }
};

const StyledCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.spacing(2),
  backgroundColor: theme.palette.background.paper,
}));

// Main Blog component for the Wallet page
const Blog = () => {
  return (
    <Box sx={{ padding: 4 }}>
      <StyledCard>
        {/* Blog image */}
        <CardMedia
          component="img"
          image={blogPost.img}
          alt={blogPost.title}
          sx={{ borderRadius: 2, marginBottom: 2, maxHeight: 400, objectFit: 'cover' }}
        />
        {/* Blog tag */}
        <Chip label={blogPost.tag} color="primary" sx={{ mb: 1 }} />
        <CardContent>
          {/* Blog title */}
          <Typography variant="h4" gutterBottom>
            {blogPost.title}
          </Typography>
          {/* Blog description */}
          <Typography variant="subtitle1" gutterBottom color="text.secondary">
            {blogPost.description}
          </Typography>
          {/* Blog content sections */}
          {blogPost.content.map((section, index) => (
            <Box key={index} sx={{ my: 3 }}>
              <Typography variant="h4" gutterBottom fontFamily={'Gabarito'}>
                {section.heading}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {section.text}
              </Typography>
            </Box>
          ))}
          {/* Author info */}
          <Box sx={{ display: 'flex', alignItems: 'center', mt: 4 }}>
            <Avatar src={blogPost.author.avatar} alt={blogPost.author.name} />
            <Box sx={{ ml: 2 }}>
              <Typography variant="body2">By {blogPost.author.name}</Typography>
              <Typography variant="caption" color="text.secondary">
                {blogPost.author.date}
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </StyledCard>
    </Box>
  );
};

export default Blog;