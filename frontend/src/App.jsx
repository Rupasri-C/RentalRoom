import { useState } from "react";
import {BrowserRouter, Routes, Route} from "react-router-dom"

import Register from "./pages/register"
import Login from "./pages/login"
import OwnerDashboard from "./pages/Owner/ownerDashboard"
import TenantDashboard from "./pages/Tenant/tenantDashboard"

function App() {
  const[email,setEmail]=useState("");
  const[password,setPassword]=useState("");

  const handleSubmit=(e)=>{
    e.preventDefault();
    console.log(email,password);
  }
  return (
    <BrowserRouter>
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="./Owner/ownerDashboard" element={<ÖwnerDashboard />} />
          <Route path="./Tenant/tenantDashboard" element={<TenantDashboard />} />
        </Routes>
    </BrowserRouter>
    );
}

export default App;