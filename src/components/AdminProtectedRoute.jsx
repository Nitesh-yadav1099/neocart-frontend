import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { jwtDecode } from 'jwt-decode';

const AdminProtectedRoute = ({ children }) => {
  const { token } = useAuth();

  if (!token) {
    // If no token, not logged in, redirect to login
    return <Navigate to="/login" />;
  }

  try {
    const decodedToken = jwtDecode(token);
    // Spring Security authorities are in the "authorities" claim
    const isAdmin = decodedToken.authorities?.includes('ROLE_ADMIN');

    if (isAdmin) {
      return children; // If user is admin, show the component
    } else {
      return <Navigate to="/" />; // If user is not admin, redirect to home
    }
  } catch (error) {
    // If token is invalid
    return <Navigate to="/login" />;
  }
};

export default AdminProtectedRoute;