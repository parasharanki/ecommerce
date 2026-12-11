import { useEffect, useState } from 'react';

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
      data: { productId }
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
    <div>
      {cart.map((item) => (
        <div key={item.productId._id}>
          <h3>{item.productId.name}</h3>
          <p>Price: {item.productId.actualPrice}</p>
          <p>Quantity: {item.quantity}</p>
          <img width="400" height="200" src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${item.productId.image  }`} alt={item.name}
                 /> 
                 <p>
                   <button onClick={() => deleteCartItem(item.productId._id)}>
        Remove Product
      </button>
                 </p>
                
        </div>
        
      ))}
      
    </div>
  );
}

export default Cartpage;