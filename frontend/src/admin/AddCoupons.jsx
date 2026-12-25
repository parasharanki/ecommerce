import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import instance from "../axios";

function Addcoupons() {
  const navigate = useNavigate();
  const [data, setData] = useState({
    code: "",
    discount: "",
    startDate: "",
    expirationDate: "",
    discountType: "",
    isActive: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  // const [value, setValue] = useState("INR");

  function handleChange(e) {
    const { name, value } = e.target;
    console.log(data ,"dataa")
    setData({ ...data, [name]: value , isActive:name === "isActive" ?e.target.checked :data.isActive });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    console.log(data,"data")
    try {
      const response = await instance.post("/coupon/add", data, {
        withCredentials: true,
      });
      if (response.status === 201) {
        navigate("/admin/coupons");
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }
  // const handleCheck = (e) => {
  //   let num = e.target.value;
  //   if (!isNaN(num)) num = Math.min(num, 100);
  //   setValue(num);
  // };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow rounded-lg">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Add New coupons</h2>
        <Link to="/admin/coupons" className="text-blue-600">
          Back to Coupons
        </Link>
      </div>

      {error && (
        <p role="alert" className="mb-4 text-red-600">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name">Coupons Code</label>
          <input
            type="text"
            id="code"
            name="code"
            placeholder="Enter coupons Name"
            value={data.code}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            required
          />
        </div>

        <div>
          <label htmlFor="discount">Discount</label>
          <input
            type="number"
            min={0}
            name="discount"
            max={data.discountType === "percentage" ? 100 : ""}
            value={data.discount}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
            placeholder={
              data.discountType === "percentage"
                ? "Enter discount percentage"
                : "Enter discount amount"
            }
          />
        </div>
        <div>
          <label htmlFor="discountType">Discount Type</label>
          <select
            onChange={handleChange}
            id="discountType"
            name="discountType"
            value={data.discountType}
            className="w-full border p-2 rounded"
          >
            <option value="INR" selected>
              INR (in rupees)
            </option>
            <option value="percentage">% (in percentage)</option>
          </select>
        </div>

        <div>
          <label htmlFor="startDate">Start Date</label>
          <input
            type="date"
            name="startDate"
            id="startDate"
            value={data.startDate}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
            placeholder="Enter start data"
          />
        </div>
        <div>
          <label htmlFor="expirationDate">Expiry Date</label>
          <input
            type="date"
            name="expirationDate"
            id="expirationDate"
            value={data.expirationDate}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
            placeholder="Enter start data"
          />
        </div>
         <div>
          <label htmlFor="isActive">Is Active</label>
          <input
            type="checkbox"
            name="isActive"
            id="isActive"
            value={data.isActive}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            placeholder="Enter start data"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded disabled:opacity-50"
        >
          {loading ? "Saving..." : "Add coupons"}
        </button>
      </form>
    </div>
  );
}

export default Addcoupons;
