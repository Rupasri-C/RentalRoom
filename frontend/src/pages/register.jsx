import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { registerschema } from "../components/registerschema";
import { zodResolver } from "@hookform/resolvers/zod";
import API from "../components/api";

function Register() {
    const navigate=useNavigate();

    const {register,handleSubmit,formState:{errors}}=useForm({resolver:zodResolver(registerschema)})

    //const handleSubmit=(e)=>{
    const onSubmit = async (data) => {
    console.log(data);

    try {
        const response = await API.post("/api/auth/register", data);

        if (response.status === 201) {
            alert("Register success");
            navigate("/login");
        }

    } catch (error) {
        console.log(error.response?.data || error.message);
    }
};


    return ( 
        
        <div className="min-h-screen flex flex-col items-center justify-center bg-blue-100">
        <h2 className="text-blue-400 text-4xl font-bold italic mb-8 mt-4 underline"> Registration</h2>
        <form onSubmit={handleSubmit(onSubmit,(errors) => console.log(errors))} className="flex flex-col gap-3 w-80">
        
        <label className ="font-bold text-2xl">Name</label>
                <input type="text"  placeholder="Enter your name" 
                    className="w-full border -gray-400 rounded-md p-3 outline-none focus:border-blue-500
                    placeholder-pink-500" {...register("name")}/>
                <p className="text-red-500 text-sm">{errors.name?.message}</p>

        <label htmlFor="name" className ="font-bold text-2xl">Name</label><br></br>
        <input type="text" id="name" required placeholder="Enter your name" 
        name="name" className="w-full border -gray-400 rounded-md p-3 outline-none focus:border-blue-500
        placeholder-pink-500"{...register("name")}></input><br></br>
        <p>{errors.name?.message}</p>
        
        <label htmlFor="email" className ="font-bold text-2xl">Email</label><br></br>
        <input type="email" id="email" required placeholder="Enter your email" 
        name="email" className="w-full border -gray-400 rounded-md p-3 outline-none focus:border-blue-500
        placeholder-pink-500"{...register("email")}></input><br></br>
        <p>{errors.email?.message}</p>

        <label htmlFor="password" className ="font-bold text-2xl">Password</label><br></br>
        <input type="password" id="password" required placeholder="Enter your password" 
        name="password" className="w-full border -gray-400 rounded-md p-3 outline-none focus:border-blue-500
        placeholder-pink-500"{...register("password")}></input><br></br>
        <p>{errors.password?.message}</p>

        <label htmlFor="role"  className ="font-bold text-2xl">Role</label><br></br>
        <select name="role" className="w-full border border-gray-400 rounded-md p-3 outline-none focus:border-blue-500 text-gray-500"{...register("role")}>
            <p>{errors.role?.message}</p>
            <option value="">Select role</option>
            <option value="tenant">Tenant</option>
            <option value="owner">Owner</option>
        </select><br></br>

        <button type="submit" className="bg-teal-600 text-white p-3 rounded-md hover:bg-teal-700">submit</button>
        </form>
        </div>
     );
}

export default Register;