function App() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Chollasit Jongkasikit</h1>
    </div>
  )
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center", // จัดกึ่งกลางแนวนอน
    alignItems: "flex-start", // 👈 เปลี่ยนตรงนี้ (ไปด้านบน)
    paddingTop: "50px",       // 👈 เว้นระยะจากขอบบน
    background: "linear-gradient(135deg, #0f172a, #020617)",
  },
  title: {
    color: "#e5e7eb",
    fontSize: "48px",
    fontWeight: "bold",
  }
}

export default App