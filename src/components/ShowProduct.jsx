import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";



function ShowProduct() {
  const nav= useNavigate()
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [getproduct, setGetproduct] = useState({});
  const [updateproduct, setUpdateproduct] = useState({});

  const { id } = useParams();
  useEffect(() => {
    axios
      .get(`https://quickbasket-wtu3.onrender.com/getproduct/${id}`)
      .then((res) => setGetproduct(res.data.data))
      .catch((err) => console.log(err));
  }, []); // ✅ This runs only once when id changes

  const updateProduct = () => {
    axios
      .put(`https://quickbasket-wtu3.onrender.com/updateproduct/${id}`,getproduct )
      .then((res) => alert(res.data.message))
      .catch((err) => alert(err.message));
    setIsModalOpen(false);
  };
  const deleteProduct=() => {
    axios.delete(`https://quickbasket-wtu3.onrender.com/productdelete/${id}`)
    .then((res)=>alert(res.data.message))
    .catch(err=>alert(err.message))
    nav('/home')
  }
  return (
    <div className="product-grid">
      <div className="product-card">
        {/* <img src={`https://source.unsplash.com/300x200/?${item.productname}`} alt={item.productname} /> */}
        <div className="product-info">
          <h3>{getproduct.productname}</h3>
          <p>{getproduct.desc}</p>
          <p>
            <b>Price:</b> ₹{getproduct.price}
          </p>
          <p>
            <b>Qty:</b> {getproduct.quantity}
          </p>
          <p>
            <b>Rating:</b> {getproduct.rating}★
          </p>
          <p>
            <b>Exp:</b> {new Date(getproduct.expdate).toLocaleDateString()}
          </p>
          <button
            style={{ backgroundColor: "green", marginRight: "5px" }}
            onClick={()=>setIsModalOpen(true)}
          >
            Edit
          </button>
          <button style={{ backgroundColor: "red" } }onClick={deleteProduct}>Delete</button>
        </div>
      </div>
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Update Product</h3>

            <input
              type="text"
              placeholder="Enter product name"
              value={getproduct.productname}
              onChange={(e) =>
                setGetproduct({
                  ...getproduct,
                  productname: e.target.value,
                })
              }
            />
            <input
              type="text"
              placeholder="Description"
              value={getproduct.desc}
               onChange={(e) =>
                setGetproduct({
                  ...getproduct,
                  desc: e.target.value,
                })
              }
            />
            <input
              type="number"
              placeholder="Qty"
              value={getproduct.quantity}
               onChange={(e) =>
                setGetproduct({
                  ...getproduct,
                  quantity: e.target.value,
                })
              }
            />
            <input
              type="number"
              placeholder="Price"
              value={getproduct.price}
              onChange={(e) =>
                setGetproduct({
                  ...getproduct,
                  price: e.target.value,
                })
              }
            />
            <input
              type="number"
              placeholder="Rating"
              value={getproduct.rating}
              onChange={(e) =>
                setGetproduct({
                  ...getproduct,
                  rating : e.target.value,
                })
              }
            />
            <input
              type="date"
              value={getproduct.expdate}
              onChange={(e) =>
                setGetproduct({
                  ...getproduct,
                  expdate: e.target.value,
                })
              }
            />

            <div className="modal-actions">
              <button
                style={{ backgroundColor: "green", marginRight: "5px" }}
                onClick={updateProduct}
              >
                Save
              </button>
              {/* <button onClick={() => setIsModalOpen(false)}>Cancel</button> */}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ShowProduct;
