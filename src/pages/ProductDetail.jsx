
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";

function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `https://fakestoreapi.com/products/${id}`
        );

        setProduct(response.data);
      } catch (err) {
        setError("Unable to load product details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <h2 className="status-message">Loading product...</h2>;
  }

  if (error || !product) {
    return <h2 className="error-message">{error || "Product not found."}</h2>;
  }

  return (
    <div className="product-detail-page">
      <Link to="/products" className="back-btn">
        ← Back to Products
      </Link>

      <div className="product-detail">
        <div className="detail-image">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="detail-info">
          <h1>{product.title}</h1>

          <p className="detail-category">
            Category: {product.category}
          </p>

          <h2 className="detail-price">
            ${product.price.toFixed(2)}
          </h2>

          <p>⭐ {product.rating?.rate || "No rating"}</p>

          <h3>Description</h3>
          <p>{product.description}</p>

          <button
            className="add-btn"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
