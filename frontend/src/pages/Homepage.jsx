import { useEffect, useState } from "react";
import instance from "../axios";
import { Link } from "react-router-dom";

import AddToCartButton from "../components/AddToCartButton";

function Homepage() {
  const [product, setProduct] = useState([]);

  async function getProducts() {
    try {
      const response = await instance.get("/product/all");

      setProduct(response.data);
    } catch (error) {
      console.log(error);
      console.log("API Error:", error.response?.data || error.message);
    }
  }

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <>
     
      <div className="grid grid-cols-2 gap-6 p-2">
        {product.map((item) => (
          <div  className="border border-gray-300 rounded-lg p-4" key={item._id}>
            <div className="flex ">
              <div>
                <h3>
                  <Link to={`/product/${item._id}`}>{item.name}</Link>
                </h3>

                <p>{item.category}</p>

                <p>Actual Price: {item.actualPrice}</p>

                <p>Discounted Price: {item.discountedPrice}</p>

                <p>{item.description}</p>
              </div>
              <div>
                <Link to={`/product/${item._id}`}>
                  <img
                    width="400"
                    height="200"
                    src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${item.image}`}
                    alt={item.name}
                  />
                </Link>
              </div>
            </div>
            <div className="p-2 flex justify-center items-center ">
              <AddToCartButton className="item center" id={item._id} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Homepage;
