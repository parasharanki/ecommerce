import React from 'react'
import { Outlet } from "react-router-dom"
import { useNavigate } from 'react-router-dom';

function ProductPage() {
   const navigate = useNavigate();
  return (
    <div> 
      <div className='flex justify-end w-full gap-4 p-4'>
         <button 
        className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline'
        onClick={() => navigate('/admin/product/add')}
      >
        Add Product
      </button>
      </div>
     



        <Outlet />
    </div>
  )
}

export default ProductPage