import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom'; // Hook to read URL params
import styles from './ProductDetailPage.module.css'; // We'll create this
import { useAuth } from '../context/AuthContext';

const ProductDetailPage = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { productId } = useParams(); // Get the product ID from the URL
  const { token, addToCart } = useAuth(); // Get the token as well
  const navigate = useNavigate(); // Initialize the navigate function
  
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/products/${productId}`);
        if (!response.ok) {
          throw new Error('Product not found');
        }
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]); // Re-run if the productId changes

  const handleAddToCart = () => {
    // 1. Check if the user is logged in
    if (!token) {
      // 2. If not, redirect them to the login page
      navigate('/login');
    } else if (product) {
      // 3. If they are logged in, add the item to the cart
      addToCart(product.id, 1);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!product) return <div>Product not found.</div>;

  return (
    <div className={styles.detailContainer}>
      <img src={product.imageUrl || 'https://via.placeholder.com/400'} alt={product.name} className={styles.productImage} />
      <div className={styles.productInfo}>
        <h1 className={styles.productName}>{product.name}</h1>
        <p className={styles.productDescription}>{product.description}</p>
        <p className={styles.productPrice}>${product.price.toFixed(2)}</p>
        <p className={styles.productStock}>In Stock: {product.stockQuantity}</p>
        <button 
        onClick={handleAddToCart} // 3. Call our new handler
        className={styles.addToCartButton}
      >
        Add to Cart
      </button>
      </div>
    </div>
  );
};

export default ProductDetailPage;