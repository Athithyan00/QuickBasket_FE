import { useState, useEffect ,} from 'react';
import { useNavigate } from 'react-router-dom';
import './styles/home.css';
import axios from 'axios';

const Home = ({setCartItems,cartItems}) => {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [proname, setProname] = useState('');
  const [desc, setDesc] = useState('');
  const [price, setPrice] = useState('');
  const [qty, setQty] = useState('');
  const [expdate, setExpdate] = useState('');
  const [rating, setRating] = useState('');
  const nav = useNavigate();
  // 🔽 Fetch products from backend
  useEffect(() => {
    axios.get('https://quickbasket-wtu3.onrender.com/products')
      .then((res) => {
        setProducts(res.data.data); // Adjust based on your API's response shape
      })
      .catch((err) => console.log("Error fetching products", err.message));
  }, [products]);

  const addData = (e) => {
    e.preventDefault();
    const newEntry = {
      productname: proname,
      price,
      desc,
      quantity: qty,
      expdate,
      rating,
    };

    axios.post('https://quickbasket-wtu3.onrender.com/postproduct', newEntry)
      .then((res) => {
        alert(res.data.message);
        // ⏬ Refresh product list after adding
        return axios.get('https://quickbasket-wtu3.onrender.com/products');
      })
      .then((res) => {
        setProducts(res.data.data);
      })
      .catch((err) => alert(err.message));

    setProname('');
    setDesc('');
    setExpdate('');
    setPrice('');
    setQty('');
    setRating('');
    setIsModalOpen(false);
  };
  const handleAddToCart =(item)=>{
    const exist = cartItems.find((e)=>{
      return e._id===item._id
    })
    if(!exist) setCartItems ([...cartItems,item])
    else alert ("Already added!")
  }

  const filteredProducts = search.trim()===""?products:
  products.filter((product) =>
    product.productname.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Header */}
      <header className="header">
        <h1>QuickBasket</h1>
        <p>Your one-stop grocery destination!</p>
        <a href="#shop" className="shop-btn">Shop Now</a>
      </header>

      {/* Product Management */}
      <section className="product-section">
        <h2>Search & Add Products</h2>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-bar"
        />
        <div className="add-product">
          <button onClick={() => setIsModalOpen(true)}>Add Product</button>
        </div>
        
      </section>

      {/* Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Add New Product</h3>

            <input
              type="text"
              placeholder="Enter product name"
              value={proname}
              onChange={(e) => setProname(e.target.value)}
            />
            <input
              type="text"
              placeholder="Description"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />
            <input
              type="number"
              placeholder="Qty"
              value={qty}
              onChange={(e) => setQty(e.target.value)}
            />
            <input
              type="number"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
            <input
              type="number"
              placeholder="Rating"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
            />
            <input
              type="date"
              value={expdate}
              onChange={(e) => setExpdate(e.target.value)}
            />

            <div className="modal-actions">
              <button onClick={addData}>Save</button>
              <button onClick={() => setIsModalOpen(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

     {/* Products Section */}
<section className="products" id="shop">
  <h2>Our Products</h2>
  <div className="product-grid" >
    {filteredProducts.length > 0 ? (
      filteredProducts.map((item, index) => (
        <div className="product-card" key={index} >
          <img src={`https://source.unsplash.com/300x200/?${item.productname}`} onClick={()=>nav(`/editproduct/${item._id}`)} alt={item.productname} />
          <div className="product-info">
            <h3>{item.productname}</h3>
            <p>{item.desc}</p>
            <p><b>Price:</b> ₹{item.price}</p>
            <p><b>Qty:</b> {item.quantity}</p>
            <p><b>Rating:</b> {item.rating}★</p>
            <p><b>Exp:</b> {new Date(item.expdate).toLocaleDateString()}</p>

          </div>
          <button className='abtn' onClick={()=> handleAddToCart(item)} >Add To Card</button>
        </div>
      ))
    ) : (
      <p>No products found.</p>
    )}
  </div>
</section>

      {/* Features */}
      <section className="features">
        <h2>Why Choose Us?</h2>
        <div className="feature-list">
          <div>
            <h4>Fresh Products</h4>
            <p>Farm-fresh fruits, veggies, and dairy.</p>
          </div>
          <div>
            <h4>Quick Delivery</h4>
            <p>Get your groceries in under 60 minutes.</p>
          </div>
          <div>
            <h4>Secure Payments</h4>
            <p>Pay with UPI, cards, or cash on delivery.</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
