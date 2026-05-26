import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import CartPage from "./pages/CartPage";
import ProductDetails from "./pages/ProductDetails";
import useCartStore from "./store/cartStore";
function Checkout() {
  const cart = useCartStore((state) => state.cart);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    coupon: "",
  });
  const navigate = useNavigate();
  const handlePlaceOrder = () => {
    navigate("/order-success");
  };
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = cart.length > 0 ? (subtotal >= 500 ? 0 : 50) : 0;
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + shipping + tax;
  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  return (
    <div
      style={{
        background: "linear-gradient(180deg, #eef2ff 0%, #f8fafc 100%)",
        minHeight: "100vh",
        padding: "40px 20px 60px",
      }}
    >
      <div
        style={{
          maxWidth: "1320px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1.7fr 1fr",
          gap: "28px",
          alignItems: "start",
        }}
      >
        <section
          style={{
            background: "rgba(255,255,255,0.98)",
            borderRadius: "32px",
            padding: "2.5rem",
            boxShadow:
              "0 30px 80px rgba(15, 23, 42, 0.08)",
            border: "1px solid rgba(148,163,184,0.15)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: "1.25rem",
              marginBottom: "2rem",
            }}
          >
            <div style={{ maxWidth: "620px" }}>
              <p
                style={{
                  textTransform: "uppercase",
                  letterSpacing: "1.8px",
                  color: "#7c3aed",
                  fontWeight: 700,
                  marginBottom: "0.75rem",
                }}
              >
                Secure Checkout
              </p>
              <h1
                style={{
                  fontSize: "2.7rem",
                  margin: 0,
                  lineHeight: 1.05,
                  color: "#0f172a",
                }}
              >
                Fast, premium payment flow
              </h1>
              <p
                style={{
                  marginTop: "1rem",
                  color: "#64748b",
                  fontSize: "1rem",
                  lineHeight: 1.75,
                }}
              >
                Enter your shipping details, choose a payment method, and review the order summary before completing checkout.
              </p>
            </div>
            <div
              style={{
                minWidth: "180px",
                padding: "1.5rem",
                borderRadius: "28px",
                background:
                  "linear-gradient(180deg, rgba(99, 102, 241, 0.16), rgba(236, 72, 153, 0.08))",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                color: "#4f46e5",
                fontWeight: 700,
              }}
            >
              Trusted, encrypted payment
            </div>
          </div>
          <div
            style={{
              display: "grid",
              gap: "1.5rem",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "1.25rem",
              }}
            >
              <label style={labelStyle}>
                Full Name
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleInput}
                  placeholder="John Doe"
                  style={inputStyle}
                />
              </label>
              <label style={labelStyle}>
                Email Address
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInput}
                  placeholder="john@example.com"
                  style={inputStyle}
                />
              </label>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "1.25rem",
              }}
            >
              <label style={labelStyle}>
                Phone Number
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInput}
                  placeholder="9876543210"
                  style={inputStyle}
                />
              </label>
              <label style={labelStyle}>
                Coupon Code
                <input
                  name="coupon"
                  value={formData.coupon}
                  onChange={handleInput}
                  placeholder="SUMMER20"
                  style={inputStyle}
                />
              </label>
            </div>
            <label style={labelStyle}>
              Delivery Address
              <textarea
                name="address"
                value={formData.address}
                onChange={handleInput}
                placeholder="Apartment, suite, street, city..."
                style={{
                  ...inputStyle,
                  minHeight: "140px",
                  resize: "vertical",
                }}
              />
            </label>
            <div>
              <p
                style={{
                  marginBottom: "1rem",
                  color: "#334155",
                  fontWeight: 700,
                }}
              >
                Payment Method
              </p>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: "1rem",
                }}
              >
                {[
                  {
                    id: "card",
                    title: "Credit / Debit",
                    subtitle: "Visa, Mastercard, Amex",
                    icon: "💳",
                  },
                  {
                    id: "upi",
                    title: "UPI",
                    subtitle: "PhonePe, Google Pay, Paytm",
                    icon: "📱",
                  },
                  {
                    id: "wallet",
                    title: "Digital Wallet",
                    subtitle: "Amazon Pay, Apple Pay",
                    icon: "👜",
                  },
                  {
                    id: "cod",
                    title: "Cash on Delivery",
                    subtitle: "Pay when delivered",
                    icon: "💵",
                  },
                ].map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setPaymentMethod(option.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "1rem",
                      padding: "1.1rem 1.25rem",
                      borderRadius: "20px",
                      border: paymentMethod === option.id
                        ? "2px solid #7c3aed"
                        : "1px solid rgba(148,163,184,0.2)",
                      background: paymentMethod === option.id
                        ? "rgba(124,58,237,0.08)"
                        : "white",
                      color: "#0f172a",
                      cursor: "pointer",
                      transition: "all 0.25s ease",
                      textAlign: "left",
                      boxShadow:
                        paymentMethod === option.id
                          ? "0 20px 50px rgba(124, 58, 237, 0.08)"
                          : "none",
                    }}
                  >
                    <span
                      style={{
                        width: "2.75rem",
                        height: "2.75rem",
                        display: "grid",
                        placeItems: "center",
                        borderRadius: "16px",
                        background: paymentMethod === option.id
                          ? "#7c3aed"
                          : "#eef2ff",
                        color: paymentMethod === option.id
                          ? "white"
                          : "#6366f1",
                        fontSize: "1.2rem",
                      }}
                    >
                      {option.icon}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <p
                        style={{
                          margin: 0,
                          fontWeight: 700,
                          color: "#0f172a",
                        }}
                      >
                        {option.title}
                      </p>
                      <p
                        style={{
                          margin: "0.35rem 0 0",
                          color: "#64748b",
                          fontSize: "0.9rem",
                        }}
                      >
                        {option.subtitle}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={handlePlaceOrder}
              style={{
                width: "100%",
                marginTop: "2rem",
                padding: "1.2rem 1.25rem",
                borderRadius: "18px",
                border: "none",
                background:
                  "linear-gradient(135deg, #6366f1, #ec4899)",
                color: "white",
                fontSize: "1rem",
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 18px 45px rgba(99, 102, 241, 0.25)",
              }}
            >
              Place order securely
            </button>
          </div>
        </section>
        <aside
          style={{
            background: "rgba(255,255,255,0.98)",
            borderRadius: "32px",
            padding: "2rem",
            boxShadow:
              "0 30px 80px rgba(15, 23, 42, 0.08)",
            border: "1px solid rgba(148,163,184,0.15)",
            position: "sticky",
            top: "40px",
            height: "fit-content",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: "1rem",
              alignItems: "flex-end",
              marginBottom: "1.75rem",
            }}
          >
            <div>
              <p
                style={{
                  margin: 0,
                  color: "#7c3aed",
                  textTransform: "uppercase",
                  letterSpacing: "1.5px",
                  fontSize: "0.8rem",
                  fontWeight: 700,
                }}
              >
                Order summary
              </p>
              <h2
                style={{
                  margin: "0.75rem 0 0",
                  fontSize: "1.8rem",
                  color: "#0f172a",
                }}
              >
                Total due
              </h2>
            </div>
            <div
              style={{
                fontSize: "1.5rem",
                fontWeight: 700,
                color: "#1e293b",
              }}
            >
              ₹{total.toLocaleString()}
            </div>
          </div>
          <div
            style={{
              borderRadius: "24px",
              overflow: "hidden",
              border: "1px solid rgba(148,163,184,0.15)",
              marginBottom: "1.5rem",
            }}
          >
            {cart.length > 0 ? (
              cart.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "1rem",
                    alignItems: "center",
                    padding: "1rem 1.25rem",
                    background: "white",
                    borderBottom:
                      "1px solid rgba(148,163,184,0.12)",
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <p
                      style={{
                        margin: 0,
                        fontWeight: 700,
                        color: "#0f172a",
                      }}
                    >
                      {item.name}
                    </p>
                    <p
                      style={{
                        margin: "0.35rem 0 0",
                        color: "#64748b",
                        fontSize: "0.9rem",
                      }}
                    >
                      Qty {item.quantity} · ₹{item.price.toLocaleString()}
                    </p>
                  </div>
                  <div
                    style={{
                      fontWeight: 700,
                      color: "#1e293b",
                      whiteSpace: "nowrap",
                    }}
                  >
                    ₹{(item.price * item.quantity).toLocaleString()}
                  </div>
                </div>
              ))
            ) : (
              <div
                style={{
                  padding: "1.5rem 1.25rem",
                  color: "#64748b",
                }}
              >
                Your cart is currently empty.
              </div>
            )}
          </div>
          <div
            style={{
              display: "grid",
              gap: "0.9rem",
              color: "#475569",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString()}</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>Shipping</span>
              <span
                style={{
                  color: shipping === 0 ? "#10b981" : "#0f172a",
                  fontWeight: shipping === 0 ? 700 : 600,
                }}
              >
                {shipping === 0 ? "FREE" : `₹${shipping}`}
              </span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>Tax (10%)</span>
              <span>₹{tax.toLocaleString()}</span>
            </div>
          </div>
          <div
            style={{
              marginTop: "1.5rem",
              padding: "1.25rem 1.5rem",
              borderRadius: "22px",
              background: "#f8fafc",
              border: "1px solid rgba(148,163,184,0.16)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span
              style={{
                fontWeight: 700,
                color: "#0f172a",
              }}
            >
              Total
            </span>
            <span
              style={{
                fontSize: "1.35rem",
                fontWeight: 700,
                background: "linear-gradient(135deg, #6366f1, #ec4899)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              ₹{total.toLocaleString()}
            </span>
          </div>
          <div
            style={{
              marginTop: "1.5rem",
              padding: "1rem 1.25rem",
              borderRadius: "18px",
              background: "#eff6ff",
              color: "#334155",
              fontSize: "0.95rem",
              lineHeight: 1.6,
            }}
          >
            Spend ₹500 or more to unlock free shipping and premium delivery.
          </div>
          <div
            style={{
              marginTop: "1.5rem",
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              padding: "1rem 1.25rem",
              borderRadius: "18px",
              background: "#f8fafc",
              border: "1px solid rgba(148,163,184,0.16)",
            }}
          >
            <span style={{ fontSize: "1.25rem" }}>🔒</span>
            <p style={{ margin: 0, color: "#475569", fontSize: "0.95rem" }}>
              128-bit secure encryption on checkout.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
function OrderSuccess() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #eef2ff 0%, #f8fafc 100%)",
        padding: "4rem 1rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          width: "100%",
          background: "white",
          borderRadius: "32px",
          padding: "3rem",
          boxShadow: "0 30px 80px rgba(15, 23, 42, 0.08)",
          border: "1px solid rgba(148,163,184,0.15)",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: "3rem",
            width: "96px",
            height: "96px",
            display: "grid",
            placeItems: "center",
            margin: "0 auto 1.5rem",
            borderRadius: "50%",
            background: "rgba(16, 185, 129, 0.12)",
            color: "#10b981",
          }}
        >
          ✓
        </div>
        <h1
          style={{
            margin: "0 0 1rem",
            fontSize: "2.5rem",
            color: "#0f172a",
          }}
        >
          Order Confirmed!
        </h1>
        <p
          style={{
            color: "#475569",
            fontSize: "1rem",
            lineHeight: 1.8,
            marginBottom: "2rem",
          }}
        >
          Your payment was successful and your order is on its way. We’re preparing your shipment now.
        </p>
        <Link
          to="/"
          style={{
            display: "inline-block",
            padding: "1rem 2rem",
            borderRadius: "16px",
            background: "linear-gradient(135deg, #6366f1, #7c3aed)",
            color: "white",
            textDecoration: "none",
            fontWeight: 700,
            boxShadow: "0 12px 30px rgba(99, 102, 241, 0.25)",
          }}
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
function Profile() {
  return (
    <div
      style={{
        background: "#f3f4f6",
        minHeight: "100vh",
        padding: "50px",
      }}
    >
      <div
        style={{
          maxWidth: "850px",
          margin: "auto",
          background: "white",
          borderRadius: "25px",
          padding: "50px",
          boxShadow:
            "0 10px 25px rgba(0,0,0,0.1)",
        }}
      >
        <div
          style={{
            textAlign: "center",
          }}
        >
          <img
            src="https://i.pravatar.cc/180"
            alt="profile"
            style={{
              width: "180px",
              height: "180px",
              borderRadius: "50%",
              objectFit: "cover",
              border:
                "5px solid #4f46e5",
            }}
          />
          <h1
            style={{
              marginTop: "25px",
              fontSize: "40px",
            }}
          >
            Sowjanya
          </h1>

          <p
            style={{
              marginTop: "10px",
              color: "gray",
              fontSize: "18px",
            }}
          >
            sowjanya@gmail.com
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(250px,1fr))",
            gap: "25px",
            marginTop: "50px",
          }}
        >
          <div style={profileCard}>
            <h2>📦 Orders</h2>
            <p
              style={{
                marginTop: "15px",
              }}
            >
              12 Orders Completed
            </p>
          </div>
          <div style={profileCard}>
            <h2>❤️ Wishlist</h2>
            <p
              style={{
                marginTop: "15px",
              }}
            >
              8 Saved Products
            </p>
          </div>
          <div style={profileCard}>
            <h2>📍 Address</h2>
            <p
              style={{
                marginTop: "15px",
              }}
            >
              Chennai, Tamil Nadu
            </p>
          </div>
          <div style={profileCard}>
            <h2>⚙️ Settings</h2>
            <p
              style={{
                marginTop: "15px",
              }}
            >
              Manage Account
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
function App() {
  const [darkMode, setDarkMode] =
    useState(false);
  const cart = useCartStore(
    (state) => state.cart
  );
  return (
    <BrowserRouter>
      <div
        style={{
          background: darkMode
            ? "#111827"
            : "#f3f4f6",
          minHeight: "100vh",
          color: darkMode
            ? "white"
            : "black",
        }}
      >
        <nav
          style={{
            background: "#111827",
            padding: "20px 40px",
            display: "flex",
            justifyContent:
              "space-between",
            alignItems: "center",
          }}
        >
          <h2 style={{ color: "white" }}>
            VS Shopping Haul
          </h2>
          <div
            style={{
              display: "flex",
              gap: "25px",
              alignItems: "center",
            }}
          >
            <Link
              to="/"
              style={navStyle}
            >
              Home
            </Link>

            <Link
              to="/cart"
              style={navStyle}
            >
              Cart ({cart.length})
            </Link>
            <Link
              to="/checkout"
              style={navStyle}
            >
              Checkout
            </Link>
            <Link
              to="/profile"
              style={navStyle}
            >
              Profile
            </Link>
            <button
              onClick={() =>
                setDarkMode(
                  !darkMode
                )
              }
              style={{
                padding:
                  "10px 18px",
                border: "none",
                borderRadius:
                  "10px",
                background:
                  "#4f46e5",
                color: "white",
                cursor: "pointer",
              }}
            >
              🌙
            </button>
          </div>
        </nav>
        <Routes>
          <Route
            path="/"
            element={<Home />}
          />
          <Route
            path="/cart"
            element={<CartPage />}
          />
          <Route
            path="/checkout"
            element={<Checkout />}
          />
          <Route
            path="/order-success"
            element={<OrderSuccess />}
          />
          <Route
            path="/profile"
            element={<Profile />}
          />
          <Route
            path="/product"
            element={
              <ProductDetails />
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
const navStyle = {
  color: "white",
  textDecoration: "none",
};
const inputStyle = {
  width: "100%",
  padding: "16px",
  borderRadius: "12px",
  border: "1px solid #ccc",
  fontSize: "16px",
};
const labelStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "0.5rem",
  color: "#334155",
  fontWeight: 600,
  fontSize: "0.95rem",
};
const paymentStyle = {
  background: "#f3f4f6",
  padding: "18px",
  borderRadius: "12px",
  fontSize: "18px",
};
const profileCard = {
  background: "#f9fafb",
  padding: "30px",
  borderRadius: "20px",
  boxShadow:
    "0 5px 15px rgba(0,0,0,0.05)",
};
export default App;