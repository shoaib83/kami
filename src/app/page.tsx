 export default function Home() {
  return (
    <div style={{ 
      backgroundColor: "lightblue", 
      minHeight: "100vh", 
      textAlign: "center", 
      padding: "40px" 
    }}>
      <h1>Welcome to Shoaib's Next.js 15 Project</h1>
      <p>This is a very simple homepage.</p>
      <input type="text" placeholder="Search here..." />
      <button style={{ 
        marginLeft: "10px", 
        padding: "5px 15px", 
        backgroundColor: "blue", 
        color: "white", 
        border: "none" 
      }}>
        Search
      </button>
    </div>
  );
}
