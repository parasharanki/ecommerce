
import { useEffect, useState } from "react";
import instance from "../axios";
import { useNavigate } from "react-router-dom";

function Homepage() {
  const navigate = useNavigate();
  const [product, setProduct] = useState([]);

  async function getProducts() {
   
    
    try {

      const response = await instance.get("/product/all");

      

    console.log("Products:", response.data);
    console.log("Image:", response.data.image);
console.log("Status:", response.status);
      setProduct(response.data

      );

    } catch (error) {
      console.log(error);    console.log("API Error:", error.response?.data || error.message);
    }
  }
async function addToCart(productId) {
    try {
      const response = await instance.post("/cart/addtocart", {
        productId,
        quantity: 1
      });

      console.log("Cart Response:", response.data);

      alert("Product added to cart successfully!");

      navigate("/cart");

    } catch (error) {
      console.log("Cart API Error:", error.response?.data || error.message);
    }
  }
  useEffect(() => {
    getProducts();
  }, []);

  return (
    <>

<button onClick={()=> navigate("/add-products-page")}>
Add Products
</button>

      <h2>All Products</h2>

   {product.map((item) => (

        <div key={item._id}>

          <h3>{item.name}</h3>

          <p>{item.category}</p>

          <p>Actual Price: {item.actualPrice}</p>

          <p>Discounted Price: {item.discountedPrice}</p>

          <p>{item.description}</p>

                <img width="400" height="200" src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${item.image}`} alt={item.name}
                 />  
    
     <p>
      <button onClick={() => addToCart(item._id)}>
Add To Cart
</button>
      
      </p>  

        </div>
        
      ))} 

     

    </>
  );
}

export default Homepage;
