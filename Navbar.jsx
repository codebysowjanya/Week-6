import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav
      style={{
        background: "#111827",
        padding: "20px 50px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2
        style={{
          color: "white",
          fontSize: "28px",
        }}
      >
        VS Shopping Haul
      </h2>
      <div
        style={{
          display: "flex",
          gap: "30px",
        }}
      >
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
          }}
        >
          Home
        </Link>
        <Link
          to="/cart"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
          }}
        >
          Cart
        </Link>
        <Link
          to="/checkout"
          style={{
            color: "white",
            textDecoration: "none",
            fontSize: "18px",
          }}
        >
          Checkout
        </Link>
      </div>
    </nav>
  );
}
export default Navbar;