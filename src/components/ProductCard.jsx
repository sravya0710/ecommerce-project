import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="card">
      <img
        src={product.imageUrl}
        alt={product.name}
      />

      <div className="card-content">
        <h3>{product.name}</h3>

        <p>{product.description}</p>

        <h4>₹ {product.price}</h4>

        <Link to={`/products/${product.id}`}>
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;