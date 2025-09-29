import React from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// 1. Import MUI components for the AppBar
import { AppBar, Toolbar, Typography, Button, Box, Badge } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'; // An icon for the cart

// You might need to install the icons package
// npm install @mui/icons-material

const Navbar = () => {
  const { token, logout, cart } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  
  const cartItemCount = cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  return (
    // 2. Use the AppBar component
    <AppBar position="static">
      <Toolbar>
        {/* Title / Home Link */}
        <Typography variant="h6" component={RouterLink} to="/" sx={{ flexGrow: 1, color: 'inherit', textDecoration: 'none' }}>
          NeoCart
        </Typography>

        {token ? (
          // Links to show if the user IS logged in
          <Box>
            <Button color="inherit" component={RouterLink} to="/profile">Profile</Button>
            <Button color="inherit" component={RouterLink} to="/cart">
              <Badge badgeContent={cartItemCount} color="error">
                <ShoppingCartIcon />
              </Badge>
            </Button>
            <Button color="inherit" onClick={handleLogout}>Logout</Button>
          </Box>
        ) : (
          // Links to show if the user is NOT logged in
          <Box>
            <Button color="inherit" component={RouterLink} to="/register">Register</Button>
            <Button color="inherit" component={RouterLink} to="/login">Login</Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;