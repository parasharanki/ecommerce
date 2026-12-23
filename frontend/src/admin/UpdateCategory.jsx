import { useState, useEffect } from "react";
import instance from "../axios";
import { useLocation, useParams } from "react-router-dom";
function UpdateCategory() {
  const [message, setMessage] = useState("");
  const [data, setData] = useState({
    name: "",
    slug: "",
    description: "",
  });
  const { id } = useParams();
  const location = useLocation();
  const category = location.state?.category;
  console.log(id);       
console.log(category);  
console.log(category.name);      

  function handleChange(e) {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const response = await instance.put(
        `/category/updateCategory/${id}`,
        data,
      );

      console.log("Category updated:", response.data);
      if (response.status === 200) {
        setMessage(response.data?.message || "Category updated successfully!");
        console.log("Category updated:", response.data);
      }
      setData({
        name: category.name || "",
        slug: category.slug || "",
        description: category.description || "",
      });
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

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded"
        >
          Update Category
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

export default UpdateCategory;
