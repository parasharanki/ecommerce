import { useState, useEffect } from "react";
import instance from "../axios";

function AddCategory() {
  const [message, setMessage] = useState("");
  const [data, setData] = useState({
    name: "",
    slug: "",
    description: "",
  });

  // for the dropdown population

  function handleChange(e) {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      

      const response = await instance.post("/category/addCategory",
       data
      );

      console.log("Category added:", response.data);
      if (response.status === 201) {
        setMessage(response.data?.message || "Category added successfully!");
        console.log("Category added:", response.data);
      }
      setData({
        name: "",
        slug: "",
        description: "",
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

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded"
        >
          Add Category
        </button>
      </form>
      {message && (
        <p style={{ color: "green", fontWeight: "bold", marginBottom: "10px" }}>
          {message}
        </p>
      )}
    </div>
  );
}

export default AddCategory;
