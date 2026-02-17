import { useState } from "react";
import "./App.css";

const productsData = [
  { id: 1, name: "Wireless Headphones", price: 1999, image: "src/assets/WhatsApp Image 2026-02-17 at 10.10.05 AM.jpeg" },
  { id: 2, name: "Smart Watch", price: 2999, image: "src/assets/WhatsApp Image 2026-02-17 at 10.09.56 AM.jpeg" },
  { id: 3, name: "Bluetooth Speaker", price: 1499, image: "src/assets/WhatsApp Image 2026-02-17 at 10.09.46 AM.jpeg" },
  { id: 4, name: "Laptop Bag", price: 999, image: "src/assets/WhatsApp Image 2026-02-17 at 10.08.57 AM.jpeg" }
];

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [cart, setCart] = useState([]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      setIsLoggedIn(true);
    } else {
      alert("Please enter email and password");
    }
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  // ---------------- LOGIN PAGE ----------------
  if (!isLoggedIn) {
    return (
      <div className="login-page">
        <form className="login-card" onSubmit={handleLogin}>
          <h2>ShopEase 🛒</h2>
          <p>Login to continue</p>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login</button>

          <p className="hint">
            Demo: enter any email & password
          </p>
        </form>
      </div>
    );
  }

  // ---------------- E-COMMERCE HOME ----------------
  return (
    <div className="app">
      <header className="navbar">
        <h2>ShopEase 🛒</h2>
        <div className="nav-right">
          <span>Cart: {cart.length}</span>
          <button className="logout" onClick={() => setIsLoggedIn(false)}>
            Logout
          </button>
        </div>
      </header>

      <div className="container">
        <div className="products">
          {productsData.map((product) => (
            <div className="card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
              <button onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        <div className="cart">
          <h3>Your Cart</h3>
          {cart.length === 0 ? (
            <p>No items in cart</p>
          ) : (
            <>
              {cart.map((item, index) => (
                <div className="cart-item" key={index}>
                  <span>{item.name}</span>
                  <span>₹{item.price}</span>
                  <button onClick={() => removeFromCart(index)}>❌</button>
                </div>
              ))}
              <h4>Total: ₹{total}</h4>
              <button className="checkout">Checkout</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}