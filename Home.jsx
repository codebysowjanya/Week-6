import { useState } from "react";
import useCartStore from "../store/cartStore";
function Home() {
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const addToCart = useCartStore((state) => state.addToCart);
  const products = [
    {
      id: 1,
      name: "MacBook Pro",
      price: 50000,
      category: "Laptop",
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1000",
    },
    {
      id: 2,
      name: "Headphones",
      price: 2000,
      category: "Audio",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000",
    },
    {
      id: 3,
      name: "Gaming Mouse",
      price: 800,
      category: "Accessories",
      image:
        "https://images.unsplash.com/photo-1527814050087-3793815479db?w=1000",
    },
    {
      id: 4,
      name: "Smart Watch",
      price: 3500,
      category: "Wearables",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000",
    },
    {
      id: 5,
      name: "iPhone 15",
      price: 80000,
      category: "Mobile",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1000",
    },
    {
      id: 6,
      name: "Bluetooth Speaker",
      price: 2500,
      category: "Audio",
      image:
        "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=1000",
    },
    {
      id: 7,
      name: "Gaming Keyboard",
      price: 1500,
      category: "Accessories",
      image:
        "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=1000",
    },
    {
      id: 8,
      name: "DSLR Camera",
      price: 45000,
      category: "Camera",
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1000",
    },
    {
      id: 9,
      name: "Tablet",
      price: 20000,
      category: "Electronics",
      image:
        "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=1000",
    },
    {
      id: 10,
      name: "AirPods",
      price: 15000,
      category: "Audio",
      image:
        "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=1000",
    },
    {
      id: 11,
      name: "Monitor",
      price: 12000,
      category: "Display",
      image:
        "https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?w=1000",
    },
    {
      id: 12,
      name: "PlayStation 5",
      price: 55000,
      category: "Gaming",
      image:
        "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=1000",
    },
    {
      id: 13,
      name: "Nike Shoes",
      price: 5000,
      category: "Style",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000",
    },
    {
      id: 14,
      name: "Backpack",
      price: 1200,
      category: "Travel",
      image:
        "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=1000",
    },
    {
      id: 15,
      name: "Sunglasses",
      price: 999,
      category: "Lifestyle",
      image:
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1000",
    },
  ];
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );
  const handleAddToCart = (product) => {
    addToCart(product);
    setMessage(`${product.name} added to cart`);
    setTimeout(() => setMessage(""), 2000);
  };
  return (
    <div className="home-page">
      {message && <div className="toast-notification">{message}</div>}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-glow hero-glow-left"></div>
        <div className="hero-glow hero-glow-right"></div>
        <div className="hero-content">
          <span className="hero-eyebrow">Premium Electronics Marketplace</span>
          <h1>VS Shopping Haul</h1>
          <p>
            Shop with confidence from our curated selection of premium
            electronics, accessories, and lifestyle essentials.
          </p>
          <a href="#products" className="btn btn-hero">
            Browse Best Sellers
          </a>
        </div>
      </section>
      <section className="search-section">
        <div className="search-container">
          <input
            type="search"
            aria-label="Search Products"
            placeholder="Search products by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>
      </section>
      <section id="products" className="products-section">
        <div className="section-heading">
          <p className="eyebrow">Best Sellers</p>
          <h2>Products You May Like</h2>
        </div>
        {filteredProducts.length === 0 ? (
          <div className="empty-state">No products matched your search.</div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article key={product.id} className="product-card">
                <div className="product-card-image-wrapper">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-card-image"
                  />
                  <span className="product-chip">{product.category}</span>
                </div>
                <div className="product-card-body">
                  <h3>{product.name}</h3>
                  <p className="product-info">Handpicked & fast delivery</p>
                  <div className="product-row">
                    <p className="product-price">₹{product.price.toLocaleString()}</p>
                    <span className="product-badge">⭐ 5.0</span>
                  </div>
                  <p className="product-meta">🚚 Free delivery on all orders</p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
      <footer className="home-footer">
        <div className="footer-content">
          <h2>VS Shopping Haul</h2>
          <p>© 2026 All Rights Reserved</p>
        </div>
      </footer>
    </div>
  );
}
export default Home;

