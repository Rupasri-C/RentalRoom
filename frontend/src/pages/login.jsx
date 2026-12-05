import { useNavigate } from 'react-router-dom';
import { useState } from 'react'
import { useLocation ,useNavigation} from 'react-router-dom'
function Login() {
    const location=useLocation();

    const [LoginData,setLoginData]=useState({
        email:"",
        password:""
    })

    const navigate=useNavigate();

    const handleChange=(e)=>{
        setLoginData({
            ...LoginData,
            [e.target.name]:e.target.value
        })
    }

    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log(LoginData);
        
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="email">email</label><br></br>
                <input type="email" id="email" required placeholder="Enter your email" 
                name="ëmail" onChange={handleChange}/><br></br>

                <label htmlFor="password">Password</label><br></br>
                <input type="password" id="password" required placeholder="Enter your password" 
                name="password" onChange={handleChange}/><br></br>

                <button type="submit">Submit</button>
            </form>
        </div>
      );
    }

export default Login;