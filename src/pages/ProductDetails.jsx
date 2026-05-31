import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../services/api";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] =
    useState(null);

  useEffect(() => {
    api.get(`/products/${id}`)
      .then((response) => {
        setProduct(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [id]);

  if (!product) {
    return <h2>Loading...</h2>;
  }

  return (
    <>
      <Navbar />

      <div className="product-details">
        <img
          src={product.imageUrl}
          alt={product.name}
        />

        <h1>{product.name}</h1>

        <p>{product.description}</p>

        <h3>₹ {product.price}</h3>
      </div>

      <Footer />
    </>
  );
}

export default ProductDetails;