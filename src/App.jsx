import { useState } from "react";
import { BrowserRouter, Link, Route, Routes,  } from "react-router-dom";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import Register from "./components/Register";
import Home from "./components/home";
import ShowProduct from "./components/ShowProduct";
import Sidebar from "./components/Sidebar";





function App() {
  const [cartItems,setCartItems]=useState([])
  const [iscartcpen,setIscartopen]=useState(false)
  return (
    <>
      
      <BrowserRouter>
       <Navbar cartItems={cartItems} setIscartopen={setIscartopen}/>
        {iscartcpen&&<Sidebar setIscartopen={setIscartopen} cartItems={cartItems}/>}
       
      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register/>}/>
        <Route path="/home" element={<Home cartItems={cartItems} setCartItems={setCartItems}/>}/>
        <Route path="/editproduct/:id" element={<ShowProduct/>}></Route>
        </Routes></BrowserRouter>
    
    </>
  );
}

export default App;
