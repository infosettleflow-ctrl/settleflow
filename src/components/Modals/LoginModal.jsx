import React, { useState } from "react";

const LoginModal = ({ onClose, switchToSignup }) => {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      
      const response = await fetch(`${API_URL}/users/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: form.email,
          password: form.password
        })
      });

      const data = await response.json();

      if (data.success) {
        alert(`Login successful! Welcome back ${data.user.fullName || data.user.username}`);
        
        // Store user info in localStorage
        localStorage.setItem('user', JSON.stringify(data.user));
        
        onClose(); // Close modal
        
        // Optional: Reload page to update UI
        // window.location.reload();
      } else {
        alert(data.message || 'Login failed. Please check your credentials.');
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Connection error. Please check if backend is running.');
    }
  };

  return (
    <div className="modal show">
      <div className="modal-content relative">
        <span onClick={onClose} className="close-btn">&times;</span>
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Login to SettleFlow
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="form-input"
            required
          />
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            className="form-input"
            required
          />

          <button type="submit" className="btn-primary w-full mb-4">
            Login
          </button>
        </form>

        <p className="text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <span className="switch-form" onClick={switchToSignup}>
            Sign up here
          </span>
        </p>

        <div className="mt-6 pt-4 border-t border-gray-200">
          <button className="w-full bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition-colors mb-2">
            Login with Google
          </button>
          <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
            Login with LinkedIn
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
