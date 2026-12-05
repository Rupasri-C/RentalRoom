import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
    const navigate=useNavigate();
    const [formData,setFormData]=useState({
        name:"",
        email:"",
        password:"",
        role:""
    })

    const handlechange=(e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        })
    }

    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log(formData);
        navigate('/login');
    }
    return ( 
        <div>
        <h1>Register Page</h1>
        <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label><br></br>
        <input type="text" id="name" required placeholder="Enter your name" 
        name="name" onChange={handlechange}></input><br></br>
        
        <label htmlFor="email">Email</label><br></br>
        <input type="email" id="email" required placeholder="Enter your email" 
        name="email" onChange={handlechange}></input><br></br>

        <label htmlFor="password">Password</label><br></br>
        <input type="password" id="password" required placeholder="Enter your password" 
        name="password" onChange={handlechange}></input><br></br>

        <label htmlFor="role">Role</label><br></br>
        <select name="role" onChange={handlechange}>
            <option value="">Select role</option>
            <option value="tenant">Tenant</option>
            <option value="owner">Owner</option>
        </select><br></br>

        <button type="submit">submit</button>
        </form>
        </div>
     );
}

export default Register;