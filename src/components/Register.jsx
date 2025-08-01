
import { Link ,useNavigate} from 'react-router-dom';
import './styles/Register.css'; // Optional styling
import { useState } from 'react';
import axios from 'axios'


function Register() {
  const nav = useNavigate();
  const [username,setUsername] = useState('');
  const [email,setEmail] = useState('');
  const [age,setAge]= useState()
  const [password,setPassword] = useState('');
  const addData=(e)=>{
    e.preventDefault();
    var newEntry = {
      username:username,
      email:email,
      age:age,
      password:password
    }
    axios.post('https://quickbasket-wtu3.onrender.com/postuser',newEntry)
    .then((response)=>alert(response.data.message))
    .catch((err)=>alert(err.message))
    setUsername('')
    setEmail('')
    setAge('')
    setPassword('')
    
  }
    
  
  
  return (
    <div className="register-wrapper">
      <div className="register-box">
        <h2>Register</h2>
        <form onSubmit={addData}>
          <input
            type="text"
            name="username"
            placeholder="Enter a username..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Enter your email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="number"
            name="age"
            placeholder="Enter your age..."
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Enter your password..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" onClick={()=>nav("/home")}>Register</button>
        </form>
        <p className="login-redirect">
          Already have an account? <Link to="/">Login here</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
