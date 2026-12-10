import React, { useState } from 'react'
import instance from "../api/axios";
function LoginAdmin() {
    
const [data,setData] =useState({
     email: "",
    password: "",
});


 function handleChange(e) {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  }

 async function handleSubmit(e) {
    e.preventDefault();

    try {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, value);
      });
     

      const response = await instance.post("/login", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("is user logged in:", response.data);
     
      setData({
         email: "",
    password: "",
        
      });

      
    } catch (error) {
      console.log("Error:", error.response?.data || error.message);
    }
  }


  return (
    <div>
        <form onSubmit={handleSubmit} >
            <div>
          <label>Login Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter login id"
            value={data.email}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>
<div>
          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="password"
            value={data.password}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>
        
        </form>
      
    </div>
  )
}

export default LoginAdmin
