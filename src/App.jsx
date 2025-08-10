import { useState, useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import Register from "./components/Register";
import Home from "./components/home";
import ShowProduct from "./components/ShowProduct";
import Sidebar from "./components/Sidebar";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [iscartopen, setIscartopen] = useState(false);

  // Load cart from localStorage when app starts
  useEffect(() => {
    const savedCart = localStorage.getItem("cartItems");
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  return (
    <BrowserRouter>
      <Navbar cartItems={cartItems} setIscartopen={setIscartopen} />
      {iscartopen && (
        <Sidebar setIscartopen={setIscartopen} cartItems={cartItems} />
      )}

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/home"
          element={<Home cartItems={cartItems} setCartItems={setCartItems} />}
        />
        <Route path="/editproduct/:id" element={<ShowProduct />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
