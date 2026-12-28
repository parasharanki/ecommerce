import { Outlet } from "react-router-dom"
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import instance from "../axios";
import { CiEdit } from "react-icons/ci";
import { MdOutlineDelete } from "react-icons/md";

function ProductPage() {
   const navigate = useNavigate();
   const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts();
  }, []);
 const handleUpdate = (item) => {
  navigate(`/admin/product/update/${item._id}`, {
    state: { products: item },
  });
};
  function getProducts() {
    instance
      .get("/product/all")

      .then((response) => {
        setProducts(response.data);
      })

      .catch((error) => {
        console.error("Error fetching products:", error);
      });
  }
    const handleDelete = async (id) => {
    try {
      const response = await instance.delete("/product/delete", {
        data: { id },
      });
      confirm()

      console.log(response.data.message);

      getProducts();
    } catch (error) {
      console.error("Error deleting product", error);
    }
  };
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
     <div>
             <div className="w-full border rounded-lg border-gray-300 overflow-x-auto mt-6">
               <table className="w-full border-collapse  border-gray-300">
                 <thead className="">
                   <tr>
                     <th className="border border-gray-300 px-4 py-3 text-left">
                      Name
                     </th>
     
                     <th className="border border-gray-300 px-4 py-3 text-left">
                       Category
                     </th>
     
                     <th className="border border-gray-300 px-4 py-3 text-right">
                      Actual Price
                     </th>
                     <th className="border border-gray-300 px-4 py-3 text-right">
                      Discounted Price
                     </th>
                   </tr>
                 </thead>
     
                 <tbody>
                   {products.map((item) => (
                     <tr key={item._id} className="hover:bg-gray-50">
                       <td className="border border-gray-300 px-4 py-3">
                         {item.name}
                       </td>
     
                       <td className="border border-gray-300 px-4 py-3">
                         {item.category}
                       </td>
                       <td className="border border-gray-300 px-4 py-3">
                          {item.actualPrice}
                       </td>
                       <td className="border border-gray-300 px-4 py-3">
                       {item.discountedPrice}
                       </td>
                       <td className="border border-gray-300 px-4 py-3">
                         <div className="flex justify-end gap-3">
                           <button
                             onClick={() => handleUpdate(item)}
                             className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                           >
                            <CiEdit />
                           </button>
     
                           <button
                             onClick={() => handleDelete(item._id)}
                             className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                           >
                            <MdOutlineDelete />
                           </button>
                         </div>
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
             </div>
           </div>



        <Outlet />
    </div>
  )
}

export default ProductPage