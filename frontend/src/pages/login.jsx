import { useNavigate } from 'react-router-dom';
import { useState } from 'react'
import { useLocation ,useNavigation} from 'react-router-dom'
function Login() {
    const location=useLocation();

    const [LoginData,setLoginData]=useState({
        email:"",
        password:"",
        role:""
    })

    const navigate=useNavigate();

    const handleChange=(e)=>{
        setLoginData({
            ...LoginData,
            [e.target.name]:e.target.value
        })
    }

    const handleSubmit=async (e)=>{
        e.preventDefault();
        console.log(LoginData);
        console.log("Selected Role:", LoginData.role);
        if(LoginData.role==="tenant"){
            navigate("/tenantDashboard")
        }else if(LoginData.role==="owner"){
            navigate("/ownerDashboard")
        }else {
        alert("Please select a role");
        }
        
        
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="email">email</label><br></br>
                <input type="email" id="email" required placeholder="Enter your email" 
                name="email" onChange={handleChange}/><br></br>

                <label htmlFor="password">Password</label><br></br>
                <input type="password" id="password" required placeholder="Enter your password" 
                name="password" onChange={handleChange}/><br></br>

                <label>Role</label><br />
                <select name="role" onChange={handleChange}>
                    <option value="">Select role</option>
                    <option value="tenant">Tenant</option>
                    <option value="owner">Owner</option>
                </select><br></br>

                <button type="submit">Submit</button>
            </form>
        </div>
      );
    }

export default Login;