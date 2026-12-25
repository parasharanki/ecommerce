import { createContext, useContext, useEffect, useState } from "react";
import instance from "../axios";

const cartContext = createContext();

function Cart({ children }) {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetchCart();
  }, []);

  async function fetchCart() {
    try {
      const response = await instance.get("/cart/getcart", {
        withCredentials: true,
      });
      if (response.data.cart) setCart(response.data.cart.products);
    } catch (error) {
      console.log(error.message);
    }
  }

  return (
    <cartContext.Provider value={{ cart, fetchCart }}>{children}</cartContext.Provider>
  );
}
export function useCart() {
  return useContext(cartContext);
}

export default Cart;
