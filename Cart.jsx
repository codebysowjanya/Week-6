import useCartStore from "../store/cartStore";
import "../styles/Cart.css";
import { Link } from "react-router-dom";
function Cart() {
  const cart = useCartStore((state) => state.cart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const totalPrice = useCartStore((state) => state.totalPrice());
  const clearCart = useCartStore((state) => state.clearCart);
  const subtotal = totalPrice;
  const shippingCost = subtotal > 500 ? 0 : 50;
  const tax = Math.round(subtotal * 0.1 * 100) / 100;
  const total = subtotal + shippingCost + tax;
  return (
    <div className="cart-container">
      <div className="cart-header">
        <h1>🛒 Shopping Cart</h1>
        <p className="cart-count">{cart.length} items</p>
      </div>
      {cart.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-content">
            <div className="empty-icon">📦</div>
            <h2>Your cart is empty</h2>
            <p>Start shopping to add items to your cart!</p>
            <Link to="/" className="continue-shopping-btn">
              Continue Shopping
            </Link>
          </div>
        </div>
      ) : (
        <div className="cart-content">
          <div className="cart-items">
            {cart.map((item) => (
              <div key={item.id} className="cart-item-card">
                <div className="item-image">
                  <div className="placeholder-image">
                    {item.image ? (
                      <img src={item.image} alt={item.name} />
                    ) : (
                      <div className="no-image">
                        <span>📷</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p className="item-description">
                    {item.description || "Premium quality product"}
                  </p>
                  <p className="item-price">₹{item.price}</p>
                </div>
                <div className="item-quantity">
                  <button
                    className="qty-btn"
                    onClick={() =>
                      updateQuantity(item.id, item.quantity - 1)
                    }
                  >
                    −
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) =>
                      updateQuantity(item.id, e.target.value)
                    }
                    className="qty-input"
                  />
                  <button
                    className="qty-btn"
                    onClick={() =>
                      updateQuantity(item.id, item.quantity + 1)
                    }
                  >
                    +
                  </button>
                </div>

                <div className="item-subtotal">
                  <p className="subtotal-label">Subtotal</p>
                  <p className="subtotal-price">
                    ₹{item.price * item.quantity}
                  </p>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                  title="Remove from cart"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-item">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="summary-item">
              <span>Shipping</span>
              <span className={shippingCost === 0 ? "free" : ""}>
                {shippingCost === 0 ? "FREE" : `₹${shippingCost}`}
              </span>
            </div>
            <div className="summary-item">
              <span>Tax (10%)</span>
              <span>₹{tax}</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-total">
              <span>Total</span>
              <span className="total-price">₹{total}</span>
            </div>
            {subtotal > 0 && subtotal <= 500 && (
              <p className="free-shipping-msg">
                ✨ Free shipping when you spend ₹500 or more
              </p>
            )}
            <div className="summary-actions">
              <button className="checkout-btn">Proceed to Checkout</button>
              <button className="continue-btn">
                <Link to="/" style={{ color: "inherit", textDecoration: "none" }}>
                  Continue Shopping
                </Link>
              </button>
            </div>
            <button className="clear-cart-btn" onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
export default Cart;