import { useState } from "react";
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Register from "./pages/register"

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
        </Routes>
    </BrowserRouter>
    );
}

export default App;