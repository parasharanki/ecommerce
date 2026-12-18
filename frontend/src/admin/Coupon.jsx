import React from 'react'
import { useState } from "react";
import instance from "../axios";


function Coupon() {
     const [data, setData] = useState({ email: "", password: "" });
      const [error, setError] = useState("");
    
    
     
    
      function handleChange(e) {
        setData({ ...data, [e.target.name]: e.target.value });
      }
    
      async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        try {
        //   const res = await instance.post("/auth/coupon");
         
         
        } catch (err) {
          setError(err.response?.data?.message || err.message);
        }
      }
    
  return (
    <div>
     <form
        className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4"
        onSubmit={handleSubmit}
      >
        {error && <p role="alert">{error}</p>}
        <div className="form-group ">
          <label
            class="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="couponCode"
          >
            Coupon Code
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="text"
            name="couponCode"
            id="couponCode"
            value={data.couponCode}
            onChange={handleChange}
            required
          />
        </div>
        <div className="pb-4 form-group">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="discount"
          >
           Discount
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="number"
            name="discount"
            id="discount"
            value={data.discount}
            onChange={handleChange}
            required
          />
        </div>
         <div className="pb-4 form-group">
            
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="validity"
          >
           Valid From
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="date"
            name="startDate"
            id="valid.from"
            value={data.date}
            onChange={handleChange}
            required
          />
        </div>
         <div className="pb-4 form-group">
            
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="validity"
          >
           Valid Till
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="date"
            name="date"
            id="valid.till"
            value={data.date}
            onChange={handleChange}
            required
          />
        </div>
        <div className="flex gap-4 items-center justify-between">
          <button
            class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            type="submit"
          >
           Apply Coupon
          </button>
      
        </div>
      </form>
    </div>
  )
}

export default Coupon
