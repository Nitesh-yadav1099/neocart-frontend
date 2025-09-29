import React from 'react';
import { useAuth } from '../context/AuthContext';
import styles from './CartPage.module.css';
import { useNavigate } from 'react-router-dom'; // 1. Import useNavigate

const CartPage = () => {
  // Get the new functions from our context
  const { cart, updateCartItemQuantity, removeCartItem, placeOrder } = useAuth();
  const navigate = useNavigate(); // 2. Get useNavigate

  if (!cart || cart.items.length === 0) {
    return (
      <div className={styles.cartContainer}>
        <h2>Your Cart</h2>
        <p>Your cart is empty.</p>
      </div>
    );
  }

  const handleQuantityChange = (itemId, newQuantity) => {
    // We parse the quantity to ensure it's a number
    updateCartItemQuantity(itemId, parseInt(newQuantity, 10));
  };

  const handleRemove = (itemId) => {
    removeCartItem(itemId);
  };

  // 3. Create the handler for placing an order
  const handlePlaceOrder = async () => {
    const newOrder = await placeOrder();
    if (newOrder) {
      // Redirect to a confirmation page (route should be created separately)
      alert(`Order #${newOrder.id} placed successfully!`);
      navigate(`/order-confirmation/${newOrder.id}`);
    }
  };

  const calculateTotal = () => {
    return cart.items.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  return (
    <div className={styles.cartContainer}>
      <h2>Your Cart</h2>
      <table className={styles.cartTable}>
        <thead>
          <tr>
            <th>Product</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Subtotal</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cart.items.map(item => (
            <tr key={item.id}>
              <td>{item.productName}</td>
              <td>
                <input
                  type="number"
                  min="1"
                  className={styles.quantityInput}
                  value={item.quantity}
                  onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                />
              </td>
              <td>${item.price.toFixed(2)}</td>
              <td>${(item.quantity * item.price).toFixed(2)}</td>
              <td>
                <button 
                  onClick={() => handleRemove(item.id)} 
                  className={styles.removeButton}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className={styles.cartTotal}>
        <h3>Total: ${calculateTotal()}</h3>
        {/* 4. Add the Place Order button */}
        <button className={styles.checkoutButton} onClick={handlePlaceOrder}>
          Place Order
        </button>
      </div>
    </div>
  );
};

export default CartPage;