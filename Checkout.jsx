import CheckoutForm from "../components/CheckoutForm";
import "../styles/Checkout.css";
function Checkout() {
  return (
    <div>
      <div style={{
        padding: "2rem 1rem",
        background: "linear-gradient(135deg, rgba(99, 102, 241, 0.12), rgba(236, 72, 153, 0.08))",
        borderBottom: "2px solid rgba(148, 163, 184, 0.1)"
      }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <h1 style={{
            fontSize: "2.5rem",
            fontWeight: 700,
            background: "linear-gradient(135deg, #6366f1, #ec4899)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            margin: 0
          }}>
            🛍️ Complete Your Order
          </h1>
          <p style={{ color: "#64748b", margin: "0.5rem 0 0 0", fontSize: "1.05rem" }}>
            Secure checkout with multiple payment options
          </p>
        </div>
      </div>
      <CheckoutForm />
    </div>
  );
}
export default Checkout;