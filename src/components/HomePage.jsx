import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CategoryList from './CategoryList';

// 1. Import MUI components for the grid and cards
import { Grid, Card, CardMedia, CardContent, Typography, CircularProgress, Box } from '@mui/material';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/products');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }
  
  if (error) return <Typography color="error" align="center">Error: {error}</Typography>;

  return (
    <div>
      <CategoryList />
      {/* 2. Use MUI's Grid component for a responsive layout */}
      <Box sx={{ p: 3 }}>
        <Grid container spacing={4}>
          {products.map(product => (
            // Grid items define the size for different breakpoints
            <Grid item key={product.id} xs={12} sm={6} md={4} lg={3}>
              {/* 3. Use MUI's Card component for each product */}
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardMedia
                  component={Link} to={`/product/${product.id}`}
                  image={product.imageUrl ? product.imageUrl : 'https://via.placeholder.com/300'}
                  title={product.name}
                  sx={{ height: 200 }}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h6" component="h2">
                    <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                      {product.name}
                    </Link>
                  </Typography>
                  <Typography variant="h5" color="text.primary">
                    ${product.price.toFixed(2)}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </div>
  );
};

export default HomePage;