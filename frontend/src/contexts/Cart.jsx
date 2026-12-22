
import { createContext, useContext, useEffect, useState } from 'react'
import instance from '../axios'

const CartContext = createContext();


function Cart({ children}) {
 
    const [cart, setCart] = useState([]);

   async function fetchCart() {
    try {
      const response = await instance.get("/cart/getcart");
      setCart(response.data.cart?.products?.length > 0 ? response.data.cart?.products?.length : []);
      console.log( response.data.cart?.products?.length );
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  }

  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <CartContext.Provider value={{ cart, fetchCart }}>
      {children}
    </CartContext.Provider>
  )
}
export function useCart() {
  return useContext(CartContext);
}
export default Cart