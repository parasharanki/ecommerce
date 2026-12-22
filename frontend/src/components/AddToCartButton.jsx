import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/Auth";
import instance from "../axios";
import { useCart } from "../contexts/Cart";

function AddToCartButton({ id }) {
  const { isLoggedIn } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const { fetchCart } = useCart();


  async function addToCart(productId) {
    try {
      if (!isLoggedIn) {
        navigate("/login?next=" + location.pathname);
      } else {
        const response = await instance.post("/cart/addtocart", {
          productId,
          quantity: 1,
        });

        console.log("Cart Response:", response.data);

        alert("Product added to cart successfully!");
        fetchCart();
      }
    } catch (error) {
      console.log("Cart API Error:", error.response?.data || error.message);
    }
  }
  return (
    <div>
      <p>
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full"
          onClick={() => addToCart(id)}
        >
          Add To Cart
        </button>
      </p>
    </div>
  );
}
export default AddToCartButton;
