import { useState, useEffect } from "react";
import instance from "../axios";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';
function UpdateCategory() {
  const [data, setData] = useState({
    name: "",
    slug: "",
    description: "",
    isActive: false,
  });
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const category = location.state?.category;


  function handleChange(e) {
    const { name, value } = e.target;
    setData({ ...data, [name]: value, isActive: name === "isActive" ? e.target.checked : data.isActive });
  }

  useEffect(() => {

    setData({
      name: category?.name || "",
      slug: category?.slug || "",
      description: category?.description || "",
      isActive: category?.isActive || false,

    });
  }, [category]);
  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await instance.put(
        `/category/updateCategory/${id}`,
        data,
      );

      console.log("Category updated:", response.data);
      if (response.status === 200) {
        console.log("Category updated:", response.data);
        toast.success(response.data?.message || 'Category updated successfully! ', {
          position: "top-right",
          autoClose: 3000,
          onClose: () => {
            navigate("/admin/category");
          }
        })

      }

    } catch (error) {
      console.log("Error:", error.response?.data || error.message);
    }
  }

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow rounded-lg">
      <h2 className="text-2xl font-bold mb-6">Update Category</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label>Category Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter Category Name"
            value={data.name}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label>Category Slug</label>
          <input
            type="text"
            name="slug"
            placeholder="Enter Category Slug"
            value={data.slug}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label>Description</label>
          <textarea
            name="description"
            placeholder="Enter Category Description"
            value={data.description}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            rows="4"
          />
        </div>
        <div>
          <label> Is Active </label>
           <input
              type="checkbox"
              name="isActive"
              checked={data.isActive}
              onChange={handleChange}
              className="mr-2"
            />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded"
        >
          Update Category
        </button>
      </form>
    </div>
  );
}

export default UpdateCategory;
