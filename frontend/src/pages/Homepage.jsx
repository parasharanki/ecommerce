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
console.log(product, "product")
  useEffect(() => {
    getProducts();
  }, []);

  function checkValidImageUrl(input) {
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
      <div className="grid grid-cols-4 gap-6 p-2">
        {product.map((item) => (
          <div className="border border-gray-300 rounded-lg p-2" key={item._id}>
            <div className="h-[50%]">
              <Link to={`/product/${item._id}`}>
                {checkValidImageUrl(item.image) ? (
                  <img
                    width="400"
                    height="200"
                    src={item.image}
                    alt={item.name}
                  />
                ) : (
                  <img
                    width="400"
                    height="200"
                    src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${item.image}`}
                    alt={item.name}
                  />
                )}
              </Link>
            </div>
            <div className="py-2 h-[50%]">
              <div>
                <h3 className="text-xl font-bold ">
                  <Link to={`/product/${item._id}`}>{item.name}</Link>
                </h3>
              </div>

              <div>
                <p className="flex items-center pt-2.5 pb-2.5">
                  <small className="text-gray-500  mr-2">
                    <del>{item.actualPrice}</del>
                  </small>
                  <strong>
                    &nbsp;
                    <FaIndianRupeeSign className="inline-block" />
                    {item.discountedPrice}
                  </strong>
                </p>
              </div>

              {/* <p>{item.description}</p> */}

              <div className=" flex justify-center items-center ">
                <AddToCartButton className="item center" id={item._id} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default Homepage;
