import { useState } from "react";
import instance from "../axios";

function Coupon() {
  const [basePrice, setBasePrice] = useState(1000);
  const [data, setData] = useState([]);
  const [error, setError] = useState("");
  const [discountValue, setDiscountValue] = useState("");
  const [discountType, setDiscountType] = useState("percentage");
const [message , setMessage] = useState()
  const handleTypeChange = (newType) => {
    setDiscountType(newType);
    setDiscountValue(""); // Reset value when switching types to avoid invalid numbers
  };

  const handleDiscountChange = (e) => {
    const val = e.target.value;
    if (val === "") {
      setDiscountValue("");
      return;
    }

    const numericVal = parseFloat(val);
    if (numericVal < 0) return;

    // Prevent percentage from exceeding 100%
    if (discountType === "percentage" && numericVal > 100) {
      setDiscountValue(100);
      return;
    }

    // Prevent flat INR discount from exceeding the base price
    if (discountType === "inr" && numericVal > basePrice) {
      setDiscountValue(basePrice);
      return;
    }

    setDiscountValue(numericVal);
  };

  function handleChange(e) {
    
    setData({ ...data, [e.target.name]: e.target.value });
  }
 

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    
    try {
      const payload = {
      ...data,
      discount: discountValue,
      discountType: discountType,
      
    };

      const res = await instance.post("/coupon/add", payload);
      console.log(res.message);
      setData("")
      setDiscountType("");
      setDiscountValue("");
      setMessage(res.message)
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }

  return (
    <div>
      <form
        className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4"
        onSubmit={handleSubmit}
      >
        {error && <p role="alert">{error}</p>}
        {message && <p role="alert">{message}</p>}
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
          {/* <input
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            type="number"
            name="discount"
            id="discount"
            value={data.discount}
            onChange={handleChange}
            required
          /> */}
           <input
               className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          type="number"
          min="0"
          max={discountType === 'percentage' ? '100' : basePrice}
          placeholder={discountType === 'inr' ? 'Enter amount in ₹' : 'Enter %'}
          value={discountValue}
          onChange={handleDiscountChange}
          style={{ flex: 1, padding: '8px' }}
        />

          <select
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={data.discountType}
            onChange={(e) => handleTypeChange(e.target.value)}
            style={{ padding: "8px" }}
          >
            <option value="percentage">% (Percentage)</option>
            <option value="inr">₹ (INR)</option>
          </select>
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
          // max={discountType === 'percentage' ? '100' : basePrice}
          // placeholder={discountType === 'inr' ? 'Enter amount in ₹' : 'Enter %'}
          // value={discountValue}
          // onChange={handleDiscountChange}
          style={{ flex: 1, padding: '8px' }}
        />
      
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
            value={data.startDate}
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
            value={data.expirationDate}
            onChange={handleChange}
            required
          />
        </div>
        <div className="flex gap-4 items-center justify-between">
          <button
            class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            type="submit"
          >
            Apply Coupon
          </button>
        </div>
      </form>
    </div>
  );
}

export default Coupon;
