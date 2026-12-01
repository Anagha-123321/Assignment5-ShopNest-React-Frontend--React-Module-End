
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to ShopEase</h1>

          <p>
            Discover amazing products at the best prices.
            Shop your favorites today!
          </p>

          <Link to="/products" className="shop-btn">
            Shop Now
          </Link>
        </div>
      </section>

      <section className="home-features">
        <div className="feature-card">
          <h3>🚚 Free Shipping</h3>
          <p>Enjoy convenient shopping.</p>
        </div>

        <div className="feature-card">
          <h3>💳 Secure Payment</h3>
          <p>Shop with confidence.</p>
        </div>

        <div className="feature-card">
          <h3>⭐ Quality Products</h3>
          <p>Explore our product collection.</p>
        </div>
      </section>
    </div>
  );
}

export default Home;
