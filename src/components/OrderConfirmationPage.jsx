import React from 'react';
import { useParams, Link } from 'react-router-dom';
import styles from './OrderConfirmationPage.module.css';

const OrderConfirmationPage = () => {
  const { orderId } = useParams();

  return (
    <div className={styles.container}>
      <div className={styles.confirmationBox}>
        <h1 className={styles.title}>Thank You For Your Order!</h1>
        <p className={styles.message}>Your order has been placed successfully.</p>
        <p className={styles.orderId}>Your Order ID is: #{orderId}</p>
        <Link to="/" className={styles.homeButton}>
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;