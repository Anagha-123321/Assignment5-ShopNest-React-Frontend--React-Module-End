
import { useCart } from "../context/CartContext";

function CartItem({ item }) {
  const { removeFromCart, updateQuantity } = useCart();

  return (
    <div className="cart-item">
      <img
        src={item.image}
        alt={item.title}
        className="cart-item-image"
      />

      <div className="cart-item-details">
        <h3>{item.title}</h3>

        <p>${item.price.toFixed(2)}</p>

        <div className="quantity-controls">
          <button
            onClick={() =>
              updateQuantity(item.id, item.quantity - 1)
            }
            disabled={item.quantity <= 1}
          >
            -
          </button>

          <span>{item.quantity}</span>

          <button
            onClick={() =>
              updateQuantity(item.id, item.quantity + 1)
            }
          >
            +
          </button>
        </div>

        <button
          className="remove-btn"
          onClick={() => removeFromCart(item.id)}
        >
          Remove
        </button>
      </div>

      <p className="cart-item-total">
        ${(item.price * item.quantity).toFixed(2)}
      </p>
    </div>
  );
}

export default CartItem;

