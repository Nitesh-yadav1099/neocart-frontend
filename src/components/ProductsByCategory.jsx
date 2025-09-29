import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import CategoryList from './CategoryList';
import { Grid, Card, CardMedia, CardContent, Typography, CircularProgress, Box } from '@mui/material';

const ProductsByCategory = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { categoryId } = useParams();

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`http://localhost:8080/api/products/category/${categoryId}`);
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
  }, [categoryId]);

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
      <Box sx={{ p: 3 }}>
        {products.length === 0 ? (
          <Typography align="center">No products found in this category.</Typography>
        ) : (
          <Grid container spacing={4}>
            {products.map(product => (
              <Grid item key={product.id} xs={12} sm={6} md={4} lg={3}>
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
        )}
      </Box>
    </div>
  );
};

export default ProductsByCategory;