import { useState, useEffect } from "react";
import instance from "../axios";
import { useLocation, useParams } from "react-router-dom";
function UpdateProduct() {
  const [basePrice, setBasePrice] = useState(1000);
  const [discountType, setDiscountType] = useState("percentage");
  const [discountValue, setDiscountValue] = useState("");
  const [message, setMessage] = useState("");
  const [data, setData] = useState({
    name: "",
    slug: "",
    category: "",
    actualPrice: "",
    discountedPrice: "",
    description: "",
  });
  const { id } = useParams();
  const location = useLocation();
  const product = location.state?.coupon;
  console.log(id);
  console.log(product);

  function handleChange(e) {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  }
 function handleImage(e) {
    setImage(e.target.files[0] || null);
  }
  async function handleSubmit(e) {
    e.preventDefault();
    

    try {
    
      const payload = {
      ...data,
      discount: discountValue,
      discountType: discountType,
    };
      const response = await instance.put(`/product/update/${id}`, payload);

      console.log("product updated:", response.data);
      if (response.status === 200) {
        setMessage(response.data?.message || "product updated successfully!");
        console.log("product updated:", response.data);
      }
      setData({
        name: product.code || "",
        slug: product.discount || "",
        category: product.category|| "",
       actualPrice: product. actualPrice || "",
          discountedPrice: product. discountedPrice || "",
             description: product. description || "",
      });
    } catch (error) {
      console.log("Error:", error.response?.data || error.message);
    }
  }
  const handleTypeChange = (newType) => {
    setDiscountType(newType);
    setDiscountValue(""); // Reset value when switching types to avoid invalid numbers
  };

  const handleDiscountChange = (e) => {
    const val = e.target.value;
    if (val === "") {
      setDiscountValue("");
      setData({ ...data, discount: "" });
      return;
    }

    const numericVal = parseFloat(val);
    if (numericVal < 0) return;

    // Prevent percentage from exceeding 100%
    if (discountType === "percentage" && numericVal > 100) {
      setDiscountValue(100);
      setData({ ...data, discount: 100 });
      return;
    }

    // Prevent flat INR discount from exceeding the base price
    if (discountType === "inr" && numericVal > basePrice) {
      setDiscountValue(basePrice);
      setData({ ...data, discount: basePrice });
      return;
    }

    setDiscountValue(numericVal);
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow rounded-lg">
      <h2 className="text-2xl font-bold mb-6">Product Update</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="form-group ">
          <label
            class="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="couponCode"
          >
           Name
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="text"
            name="name"
            id="name"
            value={data.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group ">
          <label
            class="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="couponCode"
          >
          Slug
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="text"
            name="slug"
            id="slug"
            value={data.slug}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group ">
          <label
            class="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="couponCode"
          >
        Category
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="text"
            name="category"
            id="category"
            value={data.category}
            onChange={handleChange}
            required
          />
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
        Update Product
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

export default UpdateProduct;
