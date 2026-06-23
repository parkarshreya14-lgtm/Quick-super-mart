export function Navbar() {
  return (
    <nav style={{
      backgroundColor: "#ff6b35",
      color: "white",
      padding: "15px",
      display: "flex",
      justifyContent: "space-between"
    }}>
      <h1>⚡ Quick Super Mart</h1>
      <div>
        <span style={{marginRight:"20px"}}>Home</span>
        <span style={{marginRight:"20px"}}>Products</span>
        <span style={{marginRight:"20px"}}>Offers</span>
        <span>Contact</span>
      </div>
    </nav>
  );
}