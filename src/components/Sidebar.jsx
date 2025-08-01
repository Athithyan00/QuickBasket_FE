
import { useState, useEffect } from 'react';

// 🔽 Style objects should come first
const sidebarOverlay = {
  position: "fixed",
  top: 0, right: 0, bottom: 0, left: 0,
  backgroundColor: "rgba(0,0,0,0.3)",
  display: "flex",
  justifyContent: "flex-end",
  zIndex: 999
};

const sidebarStyle = {
  width: "300px",
  backgroundColor: "#fff",
  height: "100%",
  padding: "20px",
  overflowY: "auto",
  position: "relative",
};

const closeBtnStyle = {
  position: "absolute",
  top: "10px",
  right: "10px",
  background: "red",
  color: "white",
  border: "none",
  borderRadius: "50%",
  width: "30px",
  height: "30px",
  cursor: "pointer",
};

const cartItemStyle = {
  padding: "10px",
  borderBottom: "1px solid #ccc",
};

const buyNowStyle = {
  marginTop: "20px",
  padding: "10px",
  backgroundColor: "green",
  color: "#fff",
  width: "100%",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const qtyStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginTop: "10px"
};

// 🔽 Component comes after all style objects


export default function Sidebar({ setIscartopen, cartItems }) {
  const [quantities, setQuantities] = useState({});

  // 🔁 Set initial quantity to 1 for each product
  useEffect(() => {
    const initialQuantities = {};
    cartItems.forEach(item => {
      initialQuantities[item._id] = 1;
    });
    setQuantities(initialQuantities);
  }, [cartItems]);

  const handleIncrement = (id) => {
    setQuantities(prev => ({
      ...prev,
      [id]: prev[id] + 1
    }));
  };
 
  const handleDecrement = (id) => {
    setQuantities(prev => ({
      ...prev,
      [id]: prev[id] > 1 ? prev[id] - 1 : 1
    }));
  };

  const totalPrice = cartItems.reduce((acc, item) => {
    const qty = quantities[item._id] || 1;
    return acc + item.price * qty;
  }, 0);

  const BuyNow = () => {
        var options = {
            key: "rzp_test_xtkRHI1sGHBCGM",
            key_secret: "3nIQtwifGeUyqOvkRI689JSh",
            amount: totalPrice * 100,
            currency: "INR",
            name: "Product Delivery",
            description: "for testing purpose...",
            handler: function (response) {
                alert(response.razorpay_payment_id)
                window.location.reload();
            },
            profill: {
                name: 'Athithyan',
                email: 'athithyanadhi00@gmail.com',
                contact: '8098774559'
            },
            notes: {
                address: "Razorpay Corporate"
            },
            theme: {
                color: "#2cdb8aff"
            }
        }
        var pay=new window.Razorpay(options)
        pay.open();
    }

  return (
    <div style={sidebarOverlay}>
      <div style={sidebarStyle}>
        <h2>Your Cart</h2>
        <button style={closeBtnStyle} onClick={() => setIscartopen(false)}>X</button>

        {cartItems.length > 0 ? (
          cartItems.map((ele) => (
            <div style={cartItemStyle} key={ele._id}>
              <h4>{ele.productname.toUpperCase()}</h4>
              <p>Price: ₹{ele.price}</p>
              <p>★ {ele.rating}</p>
              <div style={qtyStyle}>
                <button onClick={() => handleDecrement(ele._id)}>-</button>
                <span>{quantities[ele._id]}</span>
                <button onClick={() => handleIncrement(ele._id)}>+</button>
              </div>
              <p><b>Subtotal:</b> ₹{ele.price * (quantities[ele._id] || 1)}</p>
            </div>
          ))
        ) : (
          <h3>Your Cart is Empty</h3>
        )}

        <h2>Total Amount: ₹{totalPrice}</h2>
        <button style={buyNowStyle} onClick={BuyNow}>Buy Now</button>
      </div>
    </div>
  );
}
