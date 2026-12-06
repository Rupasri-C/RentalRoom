import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { registerschema } from "../components/registerschema";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import API from "../components/api";

function Register() {
    const navigate=useNavigate();

    const {register,handleSubmit,formState:{errors}}=useForm({resolver:zodResolver(registerschema)})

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

    //const handleSubmit=(e)=>{
    const onSubmit = async (data) => {
        console.log(data);
        try{
            const response= await API.post("/api/auth/register",data)
            if(response.data.success===true){
                alert("Register success")
                navigate("/login",{
                    state:data
                })
            }
        }catch(error){
            console.log(error.response?.data || error.message);
         }      
    }


    return ( 
        <div>
        <h1>Register Page</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="name">Name</label><br></br>
        <input type="text" id="name" required placeholder="Enter your name" 
        name="name" {...register("name")}></input><br></br>
        <p>{errors.name?.message}</p>
        
        <label htmlFor="email">Email</label><br></br>
        <input type="email" id="email" required placeholder="Enter your email" 
        name="email" {...register("email")}></input><br></br>
        <p>{errors.email?.message}</p>

        <label htmlFor="password">Password</label><br></br>
        <input type="password" id="password" required placeholder="Enter your password" 
        name="password" {...register("password")}></input><br></br>
        <p>{errors.password?.message}</p>

        <label htmlFor="role">Role</label><br></br>
        <select name="role" {...register("role")}>
            <p>{errors.role?.message}</p>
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