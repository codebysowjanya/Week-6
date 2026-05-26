import { useState } from "react";
import { z } from "zod";
import useCartStore from "../store/cartStore";
import "../styles/Checkout.css";
const checkoutSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().regex(/^\d{10}$/, "Phone number must be 10 digits"),
  address: z.string().min(15, "Address must be at least 15 characters"),
  city: z.string().min(2, "City is required"),
  zipcode: z.string().regex(/^\d{6}$/, "Zipcode must be 6 digits"),
});
function CheckoutForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zipcode: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [errors, setErrors] = useState({});
  const [orderPlaced, setOrderPlaced] = useState(false);
  const cart = useCartStore((state) => state.cart);
  const totalPrice = useCartStore((state) => state.totalPrice());
  const clearCart = useCartStore((state) => state.clearCart);
  const subtotal = totalPrice;
  const shippingCost = subtotal > 500 ? 0 : 50;
  const tax = Math.round(subtotal * 0.1 * 100) / 100;
  const total = subtotal + shippingCost + tax;
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const result = checkoutSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors = {};
      result.error.errors.forEach((err) => {
        fieldErrors[err.path[0]] = err.message;
      });
      setErrors(fieldErrors);
    } else {
      setErrors({});
      setOrderPlaced(true);
      clearCart();
      setTimeout(() => {
        alert(`Order placed successfully! Order ID: ${Date.now()}`);
      }, 500);
    }
  };
  if (orderPlaced) {
    return (
      <div className="success-container">
        <div className="success-card">
          <div className="success-icon">✓</div>
          <h2>Order Confirmed!</h2>
          <p>Thank you for your purchase. Your order has been placed successfully.</p>
          <p className="order-id">Order ID: {Date.now()}</p>
          <a href="/" className="continue-link">
            Continue Shopping
          </a>
        </div>
      </div>
    );
  }
  return (
    <div className="checkout-wrapper">
      <div className="checkout-container">
        <div className="checkout-form-section">
          <form onSubmit={handleSubmit} className="checkout-form">
            <h2 className="form-title">📍 Delivery Information</h2>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  className={`form-input ${errors.name ? "error" : ""}`}
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-input ${errors.email ? "error" : ""}`}
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="9876543210"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`form-input ${errors.phone ? "error" : ""}`}
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="city">City *</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  placeholder="New Delhi"
                  value={formData.city}
                  onChange={handleChange}
                  className={`form-input ${errors.city ? "error" : ""}`}
                />
                {errors.city && <span className="error-message">{errors.city}</span>}
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="address">Delivery Address *</label>
              <textarea
                id="address"
                name="address"
                placeholder="Enter your complete address with house/flat number, street, area..."
                value={formData.address}
                onChange={handleChange}
                className={`form-input textarea ${errors.address ? "error" : ""}`}
              />
              {errors.address && <span className="error-message">{errors.address}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="zipcode">Zipcode *</label>
              <input
                type="text"
                id="zipcode"
                name="zipcode"
                placeholder="110001"
                value={formData.zipcode}
                onChange={handleChange}
                className={`form-input ${errors.zipcode ? "error" : ""}`}
              />
              {errors.zipcode && <span className="error-message">{errors.zipcode}</span>}
            </div>
            <div className="payment-section">
              <h2 className="form-title">💳 Payment Method</h2>
              <div className="payment-methods">
                <label className={`payment-option ${paymentMethod === "card" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === "card"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <div className="payment-content">
                    <span className="payment-icon">💳</span>
                    <div>
                      <div className="payment-title">Credit/Debit Card</div>
                      <div className="payment-desc">Visa, Mastercard, Amex</div>
                    </div>
                  </div>
                </label>
                <label className={`payment-option ${paymentMethod === "upi" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={paymentMethod === "upi"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <div className="payment-content">
                    <span className="payment-icon">📱</span>
                    <div>
                      <div className="payment-title">UPI Payment</div>
                      <div className="payment-desc">Google Pay, PhonePe, Paytm</div>
                    </div>
                  </div>
                </label>
                <label className={`payment-option ${paymentMethod === "wallet" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="payment"
                    value="wallet"
                    checked={paymentMethod === "wallet"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <div className="payment-content">
                    <span className="payment-icon">👜</span>
                    <div>
                      <div className="payment-title">Digital Wallet</div>
                      <div className="payment-desc">Amazon Pay, Apple Pay</div>
                    </div>
                  </div>
                </label>
                <label className={`payment-option ${paymentMethod === "cod" ? "active" : ""}`}>
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <div className="payment-content">
                    <span className="payment-icon">💵</span>
                    <div>
                      <div className="payment-title">Cash on Delivery</div>
                      <div className="payment-desc">Pay when you receive</div>
                    </div>
                  </div>
                </label>
              </div>
            </div>
            <button type="submit" className="submit-btn">
              Complete Purchase
            </button>
          </form>
        </div>
        <div className="order-summary-section">
          <div className="order-summary">
            <h2 className="summary-title">📦 Order Summary</h2>
            <div className="order-items">
              {cart.length > 0 ? (
                cart.map((item) => (
                  <div key={item.id} className="order-item">
                    <div className="item-info">
                      <h4>{item.name}</h4>
                      <p className="item-qty">Qty: {item.quantity}</p>
                    </div>
                    <div className="item-price">₹{item.price * item.quantity}</div>
                  </div>
                ))
              ) : (
                <p className="empty-cart-msg">Your cart is empty</p>
              )}
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span className={shippingCost === 0 ? "free-shipping" : ""}>
                {shippingCost === 0 ? "FREE" : `₹${shippingCost}`}
              </span>
            </div>
            <div className="summary-row">
              <span>Tax (10%)</span>
              <span>₹{tax}</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-total">
              <span>Total Amount</span>
              <span className="total-price">₹{total}</span>
            </div>
            {subtotal > 0 && subtotal <= 500 && (
              <div className="shipping-info">
                ✨ Free shipping when you spend ₹500 or more
              </div>
            )}
            <div className="security-badge">
              <span>🔒</span>
              <span>Secure & Encrypted Payment</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default CheckoutForm;