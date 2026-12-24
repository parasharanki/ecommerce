import React from "react";
import { Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import instance from "../axios";
import { useEffect, useState } from "react";

function CategoryPage() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCategories();
  }, []);

  function getCategories() {
    instance
      .get("/category/getCategory")
      .then((response) => {
        setCategories(response.data);
      })
      .catch((error) => {
        console.error("Error fetching categories:", error);
      });
  }
  const handleDelete = async (id) => {
    try {
      const response = await instance.delete("/category/deleteCategory", {
        data: { id },
      });

      console.log(response.data.message);


      getCategories();
    } catch (error) {
      console.error("Error deleting category:", error);
    }
  };

 const handleUpdate = (item) => {
  navigate(`/admin/category/update/${item._id}`, {
    state: { category: item },
  });
};
  
  return (
    <div>
      <div className="flex justify-end w-full gap-4 p-4">
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          onClick={() => navigate("/admin/category/add")}
        >
          Add Category
        </button>
      </div>
{categories.length > 0 ? (<div>
        <div className="w-full overflow-x-auto mt-6">
          <table className="w-full border-collapse border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 px-4 py-3 text-left">
                  Category Name
                </th>

                <th className="border border-gray-300 px-4 py-3 text-left">
                  Slug
                </th>

                <th className="border border-gray-300 px-4 py-3 text-right">
                  Actions
                </th>
                <th className="border border-gray-300 px-4 py-3 text-right">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {categories.map((item) => (
                <tr key={item._id} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-3">
                    {item.name}
                  </td>

                  <td className="border border-gray-300 px-4 py-3">
                    {item.slug}
                  </td>
 <td className="border border-gray-300 px-4 py-3">
                    {item.isActive ? (
                      <span className="text-green-600 font-semibold">Active</span>
                    ) : (
                      <span className="text-red-600 font-semibold">InActive</span>
                    )}
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    
                    <div className="flex justify-end gap-3">
                      <button
                        onClick={() => handleUpdate(item)}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                      >
                        Update
                      </button>

                      <button
                        onClick={() => handleDelete(item._id)
                          
                        }
                        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                 
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>) : (
        ""
      )}
      
    </div>
  );
}

export default CategoryPage;
