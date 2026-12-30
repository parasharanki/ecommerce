import { useState, useEffect } from "react";
import instance from "../axios";
import { useLocation, useParams } from "react-router-dom";
function UpdateCoupon() {
  const [basePrice, setBasePrice] = useState(1000);
  const [discountType, setDiscountType] = useState("percentage");
  const [discountValue, setDiscountValue] = useState("");
  const [message, setMessage] = useState("");
  const [data, setData] = useState({
    code: "",
    discount: "",
    startDate: "",
    expirationDate: "",
  });
  const { id } = useParams();
  const location = useLocation();
  const coupon = location.state?.coupons;

  function handleChange(e) {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  }

  useEffect(() => {
  if (coupon) {
    setData({
      code: coupon.code || "",
      discount: coupon.discount || "",
      discountType: coupon.discountType || "percentage",
      startDate: coupon.startDate?.split("T")[0] || "",
      expirationDate: coupon.expirationDate?.split("T")[0] || "",
      minOrderValue: coupon.minOrderValue || 0,
      MaxDiscountValue: coupon.MaxDiscountValue || 0,
    });

    setDiscountValue(coupon.discount || "");
    setDiscountType(coupon.discountType || "percentage");
  }
}, [coupon]);
  async function handleSubmit(e) {
    e.preventDefault();
    

    try {
    
      const payload = {
      ...data,
      discount: discountValue,
      discountType: discountType,
    };
      const response = await instance.put(`/coupon/update/${id}`, payload);

      console.log("coupon updated:", response.data);
      if (response.status === 200) {
        setMessage(response.data?.message || "coupon updated successfully!");
        console.log("Coupon updated:", response.data);
      }
      setData({
        code: coupon.code || "",
        discount: coupon.discount || "",
        startDate: coupon.startDate || "",
        expirationDate: coupon.expirationDate || "",
      });
    } catch (error) {
      console.log("Error:", error.response?.data || error.message);
    }
  }
  const handleTypeChange = (newType) => {
    setDiscountType(newType);
    setDiscountValue(""); 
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
      <h2 className="text-2xl font-bold mb-6">Update Coupon</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="form-group ">
          <label
            class="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="couponCode"
          >
            Coupon Code
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="text"
            name="code"
            id="code"
            value={data.code}
            onChange={handleChange}
            required
          />
        </div>
        <div className="pb-4 form-group">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="discount"
          >
            Discount
          </label>

          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="number"
            min="0"
            max={discountType === "percentage" ? "100" : basePrice}
            placeholder={
              discountType === "inr" ? "Enter amount in ₹" : "Enter %"
            }
            value={discountValue}
            onChange={handleDiscountChange}
            style={{ flex: 1, padding: "8px" }}
          />
          <select
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={discountType}
            onChange={(e) => handleTypeChange(e.target.value)}
            style={{ padding: "8px" }}
          >
            <option value="percentage">% (Percentage)</option>
            <option value="inr">₹ (INR)</option>
          </select>
        </div>
        <div className="pb-4 form-group">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="validity"
          >
            Valid From
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="date"
            name="startDate"
            id="valid.from"
            value={ data.startDate}
            onChange={handleChange}
            required
          />
        </div>
        <div className="pb-4 form-group">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="validity"
          >
            Valid Till
          </label>
          <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="date"
            name="expirationDate"
            id="valid.till"
            value = {data.expirationDate}
            onChange={handleChange}
            required
          />

           <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="discount"
          >
            Min Order Value
          </label>

           <input
               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          type="number"
          min="0"
          name="minOrderValue"
          id="minOrderValue"
            value={data.minOrderValue}
            onChange={handleChange}
          style={{ flex: 1, padding: '8px' }}
        />
 <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="discount"
          >
            Max discount Value
          </label>


  <input
               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          type="number"
          min="0"
          name="MaxDiscountValue"
          id="MaxDiscountValue"
          onChange={handleChange}
            value={data.MaxDiscountValue}
          style={{ flex: 1, padding: '8px' }}
        />
        </div>
        <div className="flex gap-4 items-center justify-between">
          <button
            class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            type="submit"
          >
            Update Coupon
          </button>
        </div>
      </form>
      {message && (
        <p style={{ color: "green", fontWeight: "bold", marginBottom: "10px" }}>
          {message}
        </p>
      )}
    </div>
  );
}

export default UpdateCoupon;
