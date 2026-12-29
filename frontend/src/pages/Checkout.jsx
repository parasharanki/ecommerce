import React from 'react'
import { useLocation } from 'react-router-dom'

function Checkout() {
    const location = useLocation();
    const productDetail = location.state;
    console.log(productDetail , "productDetail")
  return (
       <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-8">
        Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Product Details */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl">

          <h2 className="text-xl font-semibold mb-5">
            Product Details
          </h2>
{/* {productDetail.productId.map((product)=>(
 <div className="flex gap-5 border-b pb-5">
            <img
              src={product.image}
              alt={product.name}
              className="w-32 h-36 object-cover rounded-lg"
            />

            <div className="flex-1">
              <h3 className="font-semibold text-lg">
                {product.name}
              </h3>

              <p className="text-gray-500 mt-2">
                Size: {product.size}
              </p>

              <p className="text-gray-500">
                Color: {product.color}
              </p>

              <p className="font-bold mt-2">
                ₹{product.price}
              </p>

              <div className="flex items-center gap-3 mt-3">
                <button
                  onClick={() =>
                    setQuantity(Math.max(1, quantity - 1))
                  }
                  className="border px-3 py-1 rounded"
                >
                  -
                </button>

                <span>{quantity}</span>

                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="border px-3 py-1 rounded"
                >
                  +
                </button>
              </div>
            </div>
          </div>
))} */}
         

          {/* Coupon Section */}
          {/* <div className="mt-6">
            <h2 className="text-xl font-semibold mb-4">
              Apply Coupon
            </h2>

            <div className="flex gap-3">
              <input
                type="text"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="Enter coupon code"
                className="border rounded-lg p-3 flex-1"
              />

              <button
                onClick={applyCoupon}
                className="bg-yellow-600 text-white px-5 rounded-lg"
              >
                Apply
              </button>
            </div>

            {message && (
              <p className="mt-3 text-sm">
                {message}
              </p>
            )}

            <p className="text-sm text-gray-500 mt-3">
              Available Coupon: SAVE10 (10% OFF)
            </p>
          </div> */}
        </div>

        {/* Price Details */}
        {/* <div className="bg-white p-6 rounded-xl h-fit">

          <h2 className="text-xl font-semibold mb-5">
            Price Details
          </h2>

          <div className="flex justify-between mb-4">
            <span>Price ({quantity} items)</span>
            <span>₹{subtotal}</span>
          </div>

          <div className="flex justify-between mb-4">
            <span>Discount</span>
            <span className="text-green-600">
              -₹{discount.toFixed(2)}
            </span>
          </div>

          <div className="flex justify-between mb-4">
            <span>Delivery Charges</span>
            <span className="text-green-600">FREE</span>
          </div>

          <hr />

          <div className="flex justify-between font-bold text-lg mt-5">
            <span>Total Amount</span>
            <span>₹{total.toFixed(2)}</span>
          </div>

          <button
            onClick={() => alert("Proceeding to payment")}
            className="w-full bg-yellow-600 text-white py-3 rounded-lg mt-6 hover:bg-yellow-700"
          >
            Place Order
          </button>

        </div> */}
      </div>
    </div>
  )
}

export default Checkout