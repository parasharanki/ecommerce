import { useState } from "react";
import instance from "../axios";
import { toast } from 'react-toastify';

function AddCategory() {
  const [data, setData] = useState({
    name: "",
    slug: "",
    description: "",
    isActive: false,
  });

  // for the dropdown population
  console.log("Data state:", data);
  function handleChange(e) {
    const { name, value } = e.target;
    setData({ ...data, [name]: value, isActive: name === "isActive" ? e.target.checked : data.isActive });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {


      const response = await instance.post("/category/addCategory",
        data
      );

      console.log("Category added:", response.data);
      if (response.status === 201) {
        console.log("Category added:", response.data);
        toast.success(response.data?.message || 'Category added successfully! ', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          draggable: true,
          theme: "dark",

        });
      }
      setData({
        name: "",
        slug: "",
        description: "",
        isActive: false,
      });


    } catch (error) {
      console.log("Error:", error.response?.data || error.message);
    }
  }

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow rounded-lg">
      <h2 className="text-2xl font-bold mb-6">Add New Category</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label>Category Name</label>
          <input

            required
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
            required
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
            required
            name="description"
            placeholder="Enter Category Description"
            value={data.description}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            rows="4"
          />
        </div>
        <div>
          <label>Is Active</label>
          <input
            type="checkbox"
            name="isActive"
            checked={data.isActive}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded"
        >
          Add Category
        </button>
      </form>
     
    </div>
  );
}

export default AddCategory;
