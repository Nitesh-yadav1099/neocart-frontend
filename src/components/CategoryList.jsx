import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './CategoryList.module.css'; // We'll create this

const CategoryList = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/categories');
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className={styles.categoryContainer}>
      <h3>Categories</h3>
      <ul className={styles.categoryList}>
        {/* Add a link to the home page to show all products */}
        <li className={styles.categoryItem}>
          <Link to="/" className={styles.link}>All Products</Link>
        </li>
        {categories.map(category => (
          <li key={category.id} className={styles.categoryItem}>
            {/* 2. Create a dynamic link for each category */}
            <Link to={`/category/${category.id}`} className={styles.link}>
              {category.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoryList;