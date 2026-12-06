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
        <div>
            <h1>Login Page</h1>

            <form onSubmit={handleSubmit}>

                <label>Email</label><br />
                <input type="email" name="email" placeholder="Enter your email" 
                onChange={handleChange} required /><br />

                <label>Password</label><br />
                <input type="password" name="password" placeholder="Enter your password" 
                onChange={handleChange} required /><br />

                <button type="submit">Login</button>

            </form>
        </div>
    );
}

export default Login;