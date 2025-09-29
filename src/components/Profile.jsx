import React, { useState } from 'react';
import styles from './Register.module.css'; // 2. Import the CSS module

const Profile = () => {
  const [profileMessage, setProfileMessage] = useState('');

  const fetchProfile = async () => {
    // 1. Get the token from localStorage
    const token = localStorage.getItem('token');

    if (!token) {
      setProfileMessage('No token found. Please log in.');
      return;
    }

    try {
      // 2. Make a request to the protected endpoint
      const response = await fetch('http://localhost:8080/api/users/profile', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          // 3. Include the token in the Authorization header
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch profile. Is your token valid?');
      }

      const data = await response.text(); // We expect a simple string back
      setProfileMessage(data);

    } catch (error) {
      setProfileMessage(error.message);
    }
  };

  return (
    <div className={styles.formContainer}>
      <h2>User Profile</h2>
      <button onClick={fetchProfile} className={styles.submitButton}>Fetch Profile</button>
      {profileMessage && <p  style={{ marginTop: '1rem' }}>{profileMessage}</p>}
    </div>
  );
};

export default Profile;