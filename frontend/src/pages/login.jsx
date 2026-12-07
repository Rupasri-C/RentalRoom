import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function Login() {

    const navigate = useNavigate();

    const [LoginData, setLoginData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setLoginData({
            ...LoginData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await API.post("/api/auth/login", LoginData);

            if (response.data.success === true) {

                alert("Login successful");

                localStorage.setItem("token", response.data.token);

                const role = response.data.user.role;

                if (role === "tenant") {
                    navigate("/tenantDashboard");
                }
                else if (role === "owner") {
                    navigate("/ownerDashboard");
                }
            }

        } catch (error) {
            alert("Login failed");
            console.log(error.response?.data || error.message);
        }
    };

    return (
       <div className="min-h-screen flex flex-col items-center justify-center bg-blue-100">

            <h2 className="text-blue-500 text-4xl font-bold mb-8 mt-4 underline">
                Login</h2>


            <form onSubmit={handleSubmit}>

                <label htmlFor="email" className="font-bold text-xl">Email</label>
                <input  type="email" required placeholder="Enter your email" name="email" value={Logindata.email}
                    onChange={handlechange} className="w-full border border-gray-400 rounded-md p-3 outline-none focus:border-blue-500 
                    placeholder-pink-500"/>


                <label htmlFor="password" className="font-bold text-xl">Password</label>
                <input type="password" required placeholder="Enter your password" name="password"  value={Logindata.password}
                    onChange={handlechange}  className="w-full border border-gray-400 rounded-md p-3 outline-none focus:border-blue-500 
                    placeholder-pink-500"/>


                <button  type="submit"  className="bg-teal-600 text-white p-3 rounded-md hover:bg-teal-700 font-bold mt-3">
                    Login</button>

            </form>
        </div>
    );
}

export default Login;