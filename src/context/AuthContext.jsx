import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [cart, setCart] = useState(null);

  useEffect(() => {
    if (token) {
      const fetchCart = async () => {
        const response = await fetch('http://localhost:8080/api/cart', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (response.ok) {
          const cartData = await response.json();
          setCart(cartData);
        }
      };
      fetchCart();
    } else {
      setCart(null);
    }
  }, [token]);

  const login = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  const addToCart = async (productId, quantity) => {
    // ... (This function should already be here)
    if (!token) return;
    try {
      const response = await fetch('http://localhost:8080/api/cart/items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ productId, quantity }),
      });
      if (response.ok) {
        const updatedCart = await response.json();
        setCart(updatedCart);
        alert("Product added to cart!");
      } else { throw new Error("Failed to add item to cart."); }
    } catch (error) { console.error(error); alert(error.message); }
  };
  
  // --- THIS IS THE LIKELY MISSING CODE ---
  const updateCartItemQuantity = async (itemId, quantity) => {
    try {
      const response = await fetch(`http://localhost:8080/api/cart/items/${itemId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ quantity }),
      });
      if (response.ok) {
        const updatedCart = await response.json();
        setCart(updatedCart);
      } else {
        throw new Error("Failed to update item quantity.");
      }
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  const removeCartItem = async (itemId) => {
    try {
      const response = await fetch(`http://localhost:8080/api/cart/items/${itemId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (response.ok) {
        const updatedCart = await response.json();
        setCart(updatedCart);
      } else {
        throw new Error("Failed to remove item from cart.");
      }
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };
  
  const placeOrder = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to place order.');
      }
      
      const newOrder = await response.json();
      // After placing the order, the cart is empty. Let's refetch it.
      const cartResponse = await fetch('http://localhost:8080/api/cart', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (cartResponse.ok) {
        const updatedCart = await cartResponse.json();
        setCart(updatedCart); // This will now be an empty cart
      }

      return newOrder; // Return the created order
    } catch (error) {
      console.error(error);
      alert(error.message);
      return null;
    }
  };
  // ------------------------------------

  const value = { token, cart, login, logout, addToCart, updateCartItemQuantity, removeCartItem, placeOrder };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};