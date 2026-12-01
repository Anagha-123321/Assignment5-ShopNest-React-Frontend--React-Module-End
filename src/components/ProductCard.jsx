
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <Link
        to={`/products/${product.id}`}
        className="product-image-link"
      >
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />
      </Link>

      <div className="product-info">
        <h3>{product.title}</h3>

        <p className="product-price">
          ${product.price.toFixed(2)}
        </p>

        <p className="product-rating">
          ⭐ {product.rating?.rate || "No rating"}
        </p>

        <div className="product-actions">
          <Link
            to={`/products/${product.id}`}
            className="details-btn"
          >
            View Details
          </Link>

          <button
            onClick={() => addToCart(product)}
            className="add-btn"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
