import { useState, useEffect } from "react";
import instance from "../axios";

function AddProduct() {
  const [message, setMessage] = useState("");
  const [data, setData] = useState({
    name: "",
    slug: "",
    category: "",
    actualPrice: "",
    discountedPrice: "",
    description: "",
  });
  const [image, setImage] = useState(null);
  // for the dropdown population
  const [showNewCategory, setShowNewCategory] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [selectedValue, setSelectedValue] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await instance.get("/category/getCategory");
        if (response.data.status === 400) {
          throw new Error("Failed to fetch data");
        }
        const data = await response.data;

        setCategories(response.data);
        console.log("Category name:", data.name);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  function handleImage(e) {
    setImage(e.target.files[0] || null);
  }

  function handleChange(e) {
    const { name, value } = e.target;

    if (name === "name") {
      const slug = value
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "");

      setData({
        ...data,
        name: value,
        slug: slug,
      });
    } else {
      setData({ ...data, [name]: value });
    }
  }
  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const formData = new FormData();
      const finalCategory = showNewCategory ? newCategory : data.category;
      Object.entries({
        ...data,
        category: finalCategory,
      }).forEach(([key, value]) => {
        formData.append(key, value);
      });
      if (image) {
        formData.append("image", image);
      }

      const response = await instance.post("/product/add", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("Product added:", response.data);
      if (response.status === 201) {
        setMessage(response.data?.message || "Product added successfully!");
        console.log("Product added:", response.data);
      }
      setData({
        name: "",
        slug: "",
        category: "",
        actualPrice: "",
        discountedPrice: "",
        description: "",
        image: "",
      });
    } catch (error) {
      console.log("Error:", error.response?.data || error.message);
    }
  }

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow rounded-lg">
      <h2 className="text-2xl font-bold mb-6">Add New Product</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label>Product Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter Product Name"
            value={data.name}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label>Product Slug</label>
          <input
            type="text"
            name="slug"
            placeholder="Enter Product Slug"
            value={data.slug}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label>Product Category</label>

          <select
            value={showNewCategory ? "new" : data.category}
            className="w-full border p-2 rounded"
            name="category"
            onChange={(e) => {
              if (e.target.value === "new") {
                setShowNewCategory(true);
                setData({ ...data, category: "" });
              } else {
                setShowNewCategory(false);
                setData({ ...data, category: e.target.value });
              }
            }}
          >
            <option value="">Select Category</option>

            {categories.map((item) => (
              <option key={item._id} value={item.name}>
                {item.name}
              </option>
            ))}

            <option value="new">Add New Category</option>
          </select>

          {showNewCategory && (
            <div className="mt-3">
              <label>New Category</label>

              <input
                type="text"
                placeholder="Enter new category"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="w-full border p-2 rounded"
              />
            </div>
          )}
        </div>
        <div>
          <label>Actual Price</label>
          <input
            type="number"
            name="actualPrice"
            placeholder="Enter Actual Price"
            value={data.actualPrice}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label>Discounted Price</label>
          <input
            type="number"
            name="discountedPrice"
            placeholder="Enter Discounted Price"
            value={data.discountedPrice}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label>Description</label>
          <textarea
            name="description"
            placeholder="Enter Product Description"
            value={data.description}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            rows="4"
          />
        </div>
        <div>
          <label>Image</label>
          <input
            type="file"
            name="Image"
            onChange={handleImage}
            className="w-full border p-2 rounded"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded"
        >
          Add Product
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

export default AddProduct;
