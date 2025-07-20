/**
 * - Author: Le Mai Chi
 * - Student ID: 105555880
 * - File: Blog.js
 * - Description: Blog tab in wallet page - Updated with database integration
 */

// Import react and MUI components
import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Avatar, 
  Card, 
  CardContent, 
  CardMedia, 
  Chip,
  CircularProgress,
  Alert,
  Grid
} from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.spacing(2),
  backgroundColor: theme.palette.background.paper,
  marginBottom: theme.spacing(3),
}));

// API service to fetch blog posts from FastAPI backend
const blogService = {
  // Fetch all blog posts
  async getAllPosts() {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/blog-posts'); // FastAPI port
      if (!response.ok) {
        throw new Error('Failed to fetch blog posts');
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching blog posts:', error);
      throw error;
    }
  },

  // Fetch single blog post by ID
  async getPostById(id) {
    try {
      const response = await fetch(`http://127.0.0.1:8000/api/blog-posts/${id}`);
      if (!response.ok) {
        throw new Error('Failed to fetch blog post');
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching blog post:', error);
      throw error;
    }
  }
};

// Single Blog Post Component
const BlogPost = ({ post }) => {
  // Parse content if it's stored as JSON string
  const parseContent = (content) => {
    if (typeof content === 'string') {
      try {
        return JSON.parse(content);
      } catch (error) {
        // If not JSON, treat as plain text and split by paragraphs
        return content.split('\n\n').map((paragraph, index) => ({
          heading: `Section ${index + 1}`,
          text: paragraph
        }));
      }
    }
    return content || [];
  };

  const contentSections = parseContent(post.content);

  return (
    <StyledCard>
      {/* Blog image */}
      {post.featured_image && (
        <CardMedia
          component="img"
          image={post.featured_image}
          alt={post.title}
          sx={{ borderRadius: 2, marginBottom: 2, maxHeight: 400, objectFit: 'cover' }}
        />
      )}
      
      {/* Blog category/tag */}
      {post.category && (
        <Chip label={post.category} color="primary" sx={{ mb: 1 }} />
      )}
      
      <CardContent>
        {/* Blog title */}
        <Typography variant="h4" gutterBottom>
          {post.title}
        </Typography>
        
        {/* Blog excerpt/description */}
        {post.excerpt && (
          <Typography variant="subtitle1" gutterBottom color="text.secondary">
            {post.excerpt}
          </Typography>
        )}

        {/* Blog content sections */}
        {Array.isArray(contentSections) ? (
          contentSections.map((section, index) => (
            <Box key={index} sx={{ my: 3 }}>
              {section.heading && (
                <Typography variant="h5" gutterBottom fontFamily={'Gabarito'}>
                  {section.heading}
                </Typography>
              )}
              <Typography variant="body1" color="text.secondary">
                {section.text || section}
              </Typography>
            </Box>
          ))
        ) : (
          // If content is just plain text
          <Typography variant="body1" color="text.secondary" sx={{ my: 3 }}>
            {post.content}
          </Typography>
        )}

        {/* Author info and date */}
        <Box sx={{ display: 'flex', alignItems: 'center', mt: 4 }}>
          <Avatar sx={{ bgcolor: 'primary.main' }}>
            {post.author_name ? post.author_name.charAt(0).toUpperCase() : 'A'}
          </Avatar>
          <Box sx={{ ml: 2 }}>
            <Typography variant="body2">
              By {post.author_name || 'CropChain Team'}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {new Date(post.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </StyledCard>
  );
};

// Main Blog component for the Wallet page
const Blog = () => {
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch blog posts when component mounts
  useEffect(() => {
    const fetchBlogPosts = async () => {
      try {
        setLoading(true);
        const posts = await blogService.getAllPosts();
        setBlogPosts(posts);
        setError(null);
      } catch (err) {
        setError('Failed to load blog posts. Please try again later.');
        console.error('Error loading blog posts:', err);
        
        // Fallback to hardcoded data if API fails
        setBlogPosts([{
          id: 1,
          title: 'Benefits of Using Ethereum (ETH) in E-Agriculture Products',
          content: JSON.stringify([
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
            }
          ]),
          category: 'Blockchain & Agriculture',
          featured_image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=800&q=80',
          excerpt: 'Ethereum offers secure, fast, and borderless transactions for e-agriculture markets. It empowers farmers and buyers by reducing fees, enhancing transparency, and enabling smart contract automation.',
          author_name: 'CropChain Team',
          created_at: new Date().toISOString()
        }]);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogPosts();
  }, []);

  // Loading state
  if (loading) {
    return (
      <Box sx={{ 
        padding: 4, 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        minHeight: 400 
      }}>
        <CircularProgress />
        <Typography sx={{ ml: 2 }}>Loading blog posts...</Typography>
      </Box>
    );
  }

  // Error state
  if (error) {
    return (
      <Box sx={{ padding: 4 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      </Box>
    );
  }

  // No posts state
  if (blogPosts.length === 0) {
    return (
      <Box sx={{ padding: 4 }}>
        <Alert severity="info">
          No blog posts available at the moment.
        </Alert>
      </Box>
    );
  }

  // Render blog posts
  return (
    <Box sx={{ padding: 4 }}>
      <Typography variant="h3" gutterBottom fontFamily={'Gabarito'} sx={{ mb: 3 }}>
        CropChain Blog
      </Typography>
      
      {/* Display multiple blog posts */}
      {blogPosts.map((post) => (
        <BlogPost key={post.id} post={post} />
      ))}
    </Box>
  );
};

export default Blog;