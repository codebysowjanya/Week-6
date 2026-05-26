function ProductDetails() {
  const product = {
    name: "MacBook Pro",
    price: "₹50,000",
    description:
      "Powerful laptop for professionals and students.",
    image:
      "https://images.unsplash.com/photo-1517336714739-489689fd1ca8",
  };
  return (
    <div
      style={{
        padding: "50px",
        background: "#f3f4f6",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(300px,1fr))",
          gap: "40px",
          background: "white",
          padding: "40px",
          borderRadius: "20px",
        }}
      >
        <div>
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: "100%",
              borderRadius: "20px",
            }}
          />
          <div
            style={{
              display: "flex",
              gap: "10px",
              marginTop: "20px",
            }}
          >
            <img
              src={product.image}
              width="80"
              style={{
                borderRadius: "10px",
              }}
            />
            <img
              src={product.image}
              width="80"
              style={{
                borderRadius: "10px",
              }}
            />
            <img
              src={product.image}
              width="80"
              style={{
                borderRadius: "10px",
              }}
            />
          </div>
        </div>
        <div>
          <h1>{product.name}</h1>
          <p
            style={{
              marginTop: "10px",
              fontSize: "22px",
              color: "#16a34a",
              fontWeight: "bold",
            }}
          >
            {product.price}
          </p>
          <p
            style={{
              marginTop: "20px",
              lineHeight: "1.8",
            }}
          >
            {product.description}
          </p>
          <p
            style={{
              marginTop: "20px",
            }}
          >
            ⭐⭐⭐⭐⭐ (4.9)
          </p>
          <button
            style={{
              marginTop: "30px",
              background:
                "linear-gradient(to right,#4f46e5,#7c3aed)",
              color: "white",
              border: "none",
              padding: "15px 30px",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "18px",
            }}
          >
            Add To Cart
          </button>
          <div
            style={{
              marginTop: "40px",
            }}
          >
            <h2>Customer Reviews</h2>
            <p
              style={{
                marginTop: "15px",
              }}
            >
              ⭐⭐⭐⭐⭐ Excellent Product!
            </p>
            <p
              style={{
                marginTop: "10px",
              }}
            >
              ⭐⭐⭐⭐ Worth the money.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ProductDetails;