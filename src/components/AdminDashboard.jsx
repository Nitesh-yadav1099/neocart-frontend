import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Typography, Link as MuiLink } from '@mui/material';


const AdminDashboard = () => {
  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Admin Dashboard
      </Typography>
      <MuiLink component={RouterLink} to="/admin/categories" variant="h6">
        Manage Categories
      </MuiLink>
      <br/>
      {/* a link to manage products here */}
      <MuiLink component={RouterLink} to="/admin/products" variant="h6">
        Manage Products
      </MuiLink>
    </Box>
  );
};

export default AdminDashboard;