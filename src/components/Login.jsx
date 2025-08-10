import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login({ setCart }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/login", { email, password });

      if (res.data.success) {
        const userId = res.data.userId;

        // Load saved cart from localStorage
        const savedCart = JSON.parse(localStorage.getItem(`cart_${userId}`)) || [];

        // ✅ Update cart in App.js
        setCart(savedCart);

        // Save token or user data if needed
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("userId", userId);

        navigate("/home");
      } else {
        alert(res.data.message);
      }
    } catch (error) {
      alert("Login failed. Please try again.");
    }
  };

  return (
    <div>
      <form onSubmit={handleLogin}>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
