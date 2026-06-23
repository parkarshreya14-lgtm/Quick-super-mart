export function Categories() {
  return (
    <div style={{padding:"30px", textAlign:"center"}}>
      <h2>Popular Categories</h2>

      <div style={{
        display:"flex",
        justifyContent:"space-around",
        marginTop:"20px"
      }}>
        <div>🥦 Vegetables</div>
        <div>🍎 Fruits</div>
        <div>🥛 Dairy</div>
        <div>🍪 Snacks</div>
      </div>
    </div>
  );
}