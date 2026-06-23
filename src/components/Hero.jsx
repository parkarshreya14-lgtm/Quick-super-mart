export function Hero() {
  return (
    <div style={{
      background: "linear-gradient(to right, #ff6b35, #ffb703)",
      color: "white",
      textAlign: "center",
      padding: "80px 20px"
    }}>
      <h1>🛒 Groceries Delivered in 10 Minutes</h1>
      <p>Fresh Fruits, Vegetables, Snacks & More</p>
      <button style={{
        backgroundColor: "green",
        color: "white",
        border: "none",
        padding: "12px 25px",
        borderRadius: "10px",
        fontSize: "16px"
      }}>
        Shop Now
      </button>
    </div>
  );
}