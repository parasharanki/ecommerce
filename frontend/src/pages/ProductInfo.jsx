import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import instance from "../axios";
import AddToCartButton from "../components/AddToCartButton";

function ProductInfo() {
  const [selectedProduct, setSelectedProduct] = useState();

  const { id } = useParams();

  useEffect(() => {
    fetchProducts();
  }, [id]);

  async function fetchProducts() {
    const response = await instance.get("/product/" + id);
    // console.log(response);
    setSelectedProduct(response.data);
  }
  return (
    <div>
      <h1>Product Information</h1>

      {selectedProduct ? (
        <div>
          <h2>{selectedProduct.name}</h2>
          <img
            // src={selectedProduct.image}

            width="200"
            src={`${import.meta.env.VITE_BACKEND_URL}/uploads/${selectedProduct.image}`}
            alt={selectedProduct.slug}
          />
          <p>
            <b>Description:</b> {selectedProduct.description}
          </p>
          <p>
            <b>Price:</b> ₹{selectedProduct.discountedPrice}
          </p>
          <p>
            <b>Category:</b> {selectedProduct.category}
          </p>
          <AddToCartButton id={selectedProduct._id} />
        </div>
      ) : (
        <p>Loading product...</p>
      )}
    </div>
  );
}

export default ProductInfo;
