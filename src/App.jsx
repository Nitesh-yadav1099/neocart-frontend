import ProductManagement from './components/ProductManagement';
import { Routes, Route } from 'react-router-dom';
import Register from './components/Register';
import Login from './components/Login';
import Profile from './components/Profile';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute'; 
import HomePage from './components/HomePage'; 
import ProductsByCategory from './components/ProductsByCategory';
import ProductDetailPage from './components/ProductDetailPage';
import CartPage from './components/CartPage';
import OrderConfirmationPage from './components/OrderConfirmationPage';
import AdminDashboard from './components/AdminDashboard';
import AdminProtectedRoute from './components/AdminProtectedRoute';
import CategoryManagement from './components/CategoryManagement';
// 1. Import CssBaseline from MUI
import { CssBaseline, Container } from '@mui/material';


function App() {
  return (
    <div>
      {/* 2. Add CssBaseline right at the start */}
      <CssBaseline />
      <Navbar />
      {/* 3. Wrap routes in a Container for nice padding */}
      <Container>
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/category/:categoryId" element={<ProductsByCategory />} />
          <Route path="/product/:productId" element={<ProductDetailPage />} />
          <Route 
            path="/cart"
            element={ <ProtectedRoute> <CartPage /> </ProtectedRoute> }
          />
          <Route 
            path="/order-confirmation/:orderId" 
            element={ <ProtectedRoute> <OrderConfirmationPage /> </ProtectedRoute> } 
          />
          <Route 
            path="/profile" 
            element={ <ProtectedRoute> <Profile /> </ProtectedRoute> } 
          />
          {/* Add the new admin-only route */}
           <Route
            path="/admin"
            element={ <AdminProtectedRoute> <AdminDashboard /> </AdminProtectedRoute> }
          />
          {/* Add the new route for managing categories */}
          <Route
            path="/admin/categories"
            element={ <AdminProtectedRoute> <CategoryManagement /> </AdminProtectedRoute> }
          />
          <Route
            path="/admin/products"
            element={ <AdminProtectedRoute> <ProductManagement /> </AdminProtectedRoute> }
          />
        </Routes>
      </Container>
    </div>
  )
}

export default App;