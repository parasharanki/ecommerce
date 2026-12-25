import { useEffect, useState } from "react";
import instance from "../axios";
import { Link } from "react-router-dom";
import { FaIndianRupeeSign } from "react-icons/fa6";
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

  function checkValidUrl(input) {
    let url;
    try {
      url = new URL(input);
      return true;
    } catch (_) {
      return false;
    }
  }

  return (
    <>
      <div className="grid grid-cols-4 gap-6">
        {product.map((item) => (
          <div
            className="border border-gray-300 rounded-lg p-4 h-96"
            key={item._id}
          >
            <div className="h-[50%]">
              <Link to={`/product/${item._id}`} className="h-full block">
                {checkValidUrl(item.image) ? (
                  <img
                    src={`${item.image}`}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${item.image}`}
                    className="w-full"
                    alt={item.name}
                  />
                )}
              </Link>
            </div>
            <div>
              <h3 className="font-bold text-xl">
                <Link to={`/product/${item._id}`}>{item.name}</Link>
              </h3>

              <p className="flex items-center pt-2.5 pb-2.5">
                <small className="text-[10px]">
                  <del>{item.actualPrice}</del>
                </small>
                <strong>
                  &nbsp;
                  <FaIndianRupeeSign className="inline-block" />
                  {item.discountedPrice}
                </strong>
              </p>
            </div>

            <AddToCartButton className="item center" id={item._id} />
          </div>
        ))}
      </div>
    </>
  );
}

export default Homepage;
