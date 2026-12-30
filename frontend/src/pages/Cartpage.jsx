
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import instance from "../axios";

function Cartpage() {
  const [cart, setCart] = useState([]);
  const [coupon, setCoupon] = useState("");
  const [showCoupon, setShowCoupon] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const[totalAmount , setTotalAmount]  = useState()
  const [userID, setUserID] = useState()
  const [discountedPrice, setDiscountedPrice] = useState()

  const navigate = useNavigate();

  // Get Cart Products
  async function getCart() {
    try {
      const response = await instance.get("/cart/getcart");
setTotalAmount(response.data.totalAmount)
setUserID(response.data.cart.userId)
      setCart(response.data.cart.products || []);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  }

  // Delete Cart Product
  async function deleteCartItem(productId) {
    try {
      await instance.delete("/cart/deletecartitem", {
        data: { productId },
      });

      // Update cart after deleting product
      setCart((prev) =>
        prev.filter(
          (item) => item.productId._id !== productId
        )
      );

      // Recalculate coupon after cart changes
      setDiscount(0);
      setAppliedCoupon("");
      setCouponMessage("");
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  }

 

  // Apply Coupon
  async function handleApplyCoupon() {
    try {
        if (cart.length === 0) {
      setCouponMessage("Your cart is empty");
      return;
    }

    if(!coupon) {
      setCouponMessage("Please enter coupon code ")
    }
    
const data = {
  code :coupon,
  cart: cart,
  userId :userID
}
    if (coupon.trim().toUpperCase()) {
    
   const response =  await instance.post(
        "/coupon/applyCoupon",
         data
      );
      console.log(response.message)
      console.log(response.data.result.totalAmount)
      setDiscountedPrice(response.data.result)
      
  }
    } catch (error) {
      setCouponMessage(error.response.data.message)
    }
  
}


  // Remove Coupon
  function removeCoupon() {
    setDiscount(0);
    setCoupon("");
    setAppliedCoupon("");
    setCouponMessage("");
  }

  // Final Amount
 

  // Fetch Cart
  useEffect(() => {
    getCart();
  }, []);

  // Checkout
  function handleCheckout() {
    if (cart.length === 0) return;

    navigate("/checkout", {
      state: {
        products: cart,
        couponCode: appliedCoupon,
        discount: discount,
        totalAmount: finalAmount,
      },
    });
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 md:px-10">

      {/* Page Heading */}
      <div className="max-w-6xl mx-auto">

        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
          My Shopping Bag
        </h1>

        <p className="text-gray-500 mb-8">
          {cart.length} Products in your bag
        </p>

        {cart.length === 0 ? (

          /* Empty Cart */
          <div className="bg-white rounded-xl p-10 text-center shadow-sm">

            <h2 className="text-xl font-semibold mb-3">
              Your Shopping Bag is Empty!
            </h2>

            <p className="text-gray-500 mb-5">
              Add some products to your bag.
            </p>

            <button
              onClick={() => navigate("/")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
            >
              Continue Shopping
            </button>

          </div>

        ) : (

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* LEFT SIDE - PRODUCTS */}
            <div className="lg:col-span-2 space-y-4">

              {cart.map((item) => (

                <div
                  key={item.productId._id}
                  className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm"
                >

                  <div className="flex flex-col sm:flex-row gap-5">

                    {/* Product Image */}
                    <div className="shrink-0">

                      <img
                        src={item.productId.image}
                        alt={item.productId.name}
                        className="w-full sm:w-36 h-44 object-cover rounded-lg"
                      />

                    </div>

                    {/* Product Information */}
                    <div className="flex-1">

                      <h2 className="text-lg font-semibold text-gray-800">
                        {item.productId.name}
                      </h2>

                      <p className="text-gray-500 text-sm mt-2">
                        Product Description: {item.productId.description}
                      </p>

                      <p className="text-gray-600 mt-3">
                        Quantity: {item.quantity}
                      </p>

                      <p className="text-xl font-bold mt-3">
                        ₹
                        {(
                          Number(item.productId.actualPrice) *
                          item.quantity
                        ).toFixed(2)}
                      </p>

                      {/* Remove Button */}
                      <div className="mt-5 flex gap-4">

                        <button
                          onClick={() =>
                            deleteCartItem(item.productId._id)
                          }
                          className="text-red-500 hover:text-red-700 font-semibold text-sm"
                        >
                          Remove
                        </button>

                      </div>

                    </div>

                  </div>

                </div>

              ))}

            </div>

            {/* RIGHT SIDE - PRICE DETAILS */}
            <div className="space-y-5">

              {/* Coupon Section */}
              <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">

                <h2 className="text-lg font-bold text-gray-800 mb-4">
                  Coupons
                </h2>

                <div className="flex justify-between items-center">

                  <div>
                    <p className="font-semibold text-gray-700">
                      Apply Coupon
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      Save more on your order
                    </p>
                  </div>

                  {!showCoupon && (
                    <button
                      onClick={() => setShowCoupon(true)}
                      className="text-blue-600 font-bold text-sm"
                    >
                      APPLY
                    </button>
                  )}

                </div>

                {/* Coupon Input */}
                {showCoupon && (

                  <div className="mt-4">

                    <div className="flex gap-2">

                      <input
                        type="text"
                        placeholder="Enter coupon code"
                        value={coupon}
                        name="coupon"
                        required
                        onChange={(e) => setCoupon(e.target.value)}
                        className="border border-gray-300 rounded-lg p-3 w-full outline-none focus:border-blue-500"
                      />

                      <button
                        onClick={handleApplyCoupon}
                        className="bg-blue-600 text-white px-4 rounded-lg font-semibold"
                      >
                        Apply
                      </button>



                    </div>

                    <p
                      className={`text-sm mt-2 ${
                        appliedCoupon
                          ? "text-green-600"
                          : "text-red-500"
                      }`}
                    >
                      {couponMessage}
                    </p>

                  </div>

                )}

                {/* Applied Coupon */}
                {appliedCoupon && (

                  <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-3 flex justify-between items-center">

                    <div>
                      <p className="font-bold text-green-700">
                        {appliedCoupon}
                      </p>

                      <p className="text-xs text-green-600">
                        10% discount applied
                      </p>
                    </div>

                    <button
                      onClick={removeCoupon}
                      className="text-red-500 text-sm font-semibold"
                    >
                      REMOVE
                    </button>

                  </div>

                )}

              </div>

              {/* Price Details */}
              <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">

                <h2 className="text-lg font-bold text-gray-800 mb-5">
                  Price Details
                </h2>

                <div className="space-y-4">

                  <div className="flex justify-between text-gray-600 text-sm">
                    <span>Total MRP</span>

                    <span>
                      ₹{totalAmount}
                    </span>
                  </div>

                  <div className="flex justify-between text-gray-600 text-sm">
                    <span>Coupon Discount</span>

                    <span className="text-green-600">
                       {discountedPrice?.CouponDiscount ?  discountedPrice?.CouponDiscount : "0.00"}
                    </span>
                  </div>

                  <hr />

                  <div className="flex justify-between font-bold text-lg text-gray-800">

                    <span>Total Amount</span>

                    <span>
                      ₹ {discountedPrice?.totalAmount ?discountedPrice?.totalAmount : totalAmount }
                    </span>

                  </div>

                </div>

                {/* Checkout Button */}
                <button
                  onClick={handleCheckout}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg mt-6 transition"
                >
                  PLACE ORDER
                </button>

                <p className="text-xs text-gray-400 text-center mt-3">
                  Safe and secure shopping
                </p>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default Cartpage;
