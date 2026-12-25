import { useState, useEffect } from "react";
import instance from "../axios";
import { Link } from "react-router-dom";
import { CiTrash, CiEdit } from "react-icons/ci";

function Products() {
  const [showpopUp, setShowpopUp] = useState(false);
  const [savedProducts, setSavedProducts] = useState([]);
  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    const response = await instance.get("/product/all", {
      withCredentials: true,
    });
    setSavedProducts(response.data);
  }

  async function handleDelete(slug) {
    try {
      const choice = confirm("Are you sure you want to delete ?");
      if (choice) {
        const response = await instance.delete("/product/" + slug, {
          withCredentials: true,
        });
        console.log(response);
        if (response.status === 200) fetchProducts();
      }
    } catch (error) {
      console.log(error.message);
    }
  }

  return (
    <>
      <div className="p-10">
        <header className="flex items-center justify-between mb-2 p-3 rounded bg-amber-50">
          <h2 className="font-bold text-2xl">Products</h2>
          <Link to="/admin/products/add">Add Product</Link>
        </header>
        <section>
          <table className="w-full table-auto border-collapse text-sm">
            <thead>
              <tr>
                <th className="border-b border-gray-200 px-4 py-2 text-left font-medium text-black">
                  Name
                </th>
                <th className="border-b border-gray-200 px-4 py-2 text-left font-medium text-black">
                  Slug
                </th>
                <th className="border-b border-gray-200 px-4 py-2 text-left font-medium text-black">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {savedProducts.length > 0 ? ( savedProducts.map((product) => {
                return (
                  <tr key={product._id}>
                    <td className="px-4 py-2">
                      <img
                        className="h-16 w-16 p-1 border border-solid inline-block mr-2 object-cover"
                        src={product.image}
                      />
                      {product.name}
                    </td>
                    <td className="px-4 py-2">{product.slug}</td>
                    <td className="px-4 py-2">
                      <CiTrash
                        className="inline-block h-6 w-6"
                        onClick={() => handleDelete(product.slug)}
                        // onClick={()=> handleConfirmation()}
                      />
                      <CiEdit className="inline-block h-6 w-6" />
                    </td>
                  </tr>
                );
              })):( 
                <p>No Product foundx</p>
              )}
           
            </tbody>
          </table>
        </section>
      </div>
    </>
  );
}

export default Products;
