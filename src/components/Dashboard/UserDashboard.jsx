import React, { useState, useEffect } from 'react';

const UserDashboard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get user from localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.reload();
  };

  if (!user) {
    return null; // Don't show dashboard if not logged in
  }

  return (
    <div className="user-dashboard">
      <h2>Welcome, {user.fullName || user.username}!</h2>
      <p>Email: {user.email}</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default UserDashboard;

