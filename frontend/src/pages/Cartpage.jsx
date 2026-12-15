import { useEffect, useState } from "react";

import instance from "../axios";

function Cartpage() {
  const [cart, setCart] = useState([]);

  async function getCart() {
    try {
      const response = await instance.get("/cart/getcart");

      console.log("Cart Response:", response.data.cart.products);

      setCart(response.data.cart.products);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  }

  async function deleteCartItem(productId) {
    try {
      const response = await instance.delete("/cart/deletecartitem", {
        data: { productId },
      });

      console.log(response.data);

      getCart();
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  }
  useEffect(() => {
    getCart();
  }, []);

  return (
    <div className="grid grid-cols-2 gap-6 p-2">
      {cart.map((item) => (
        <div key={item.productId._id}>
          <div className="border border-gray-300 rounded-lg p-4">
          <div className="flex flex-row">
          <div>
            <h3>{item.productId.name}</h3>
          <p>Price: {item.productId.actualPrice}</p>
          <p>Quantity: {item.quantity}</p>
          </div>
          <div>
             <img
            width="400"
            height="200"
            src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${item.productId.image}`}
            alt={item.name}
          />
          </div>
         </div>

          <div className="p-2 flex justify-center items-center ">
            <button 
             className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full"
            onClick={() => deleteCartItem(item.productId._id)}>
              Remove Product
            </button>
          </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Cartpage;
