export default function Services() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>My Services</h1>

      <div style={styles.servicesGrid}>
        
        {/* Service 1*/}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Beginner Web Development</h3>
          <p style={styles.cardText}>
            Building personal portfolio sites and simple websites using HTML, CSS, JavaScript
          </p>
        </div>

        {/* Service 2*/}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Basic Java Programming</h3>
          <p style={styles.cardText}>
            Developing java console applications using object-oriented concepts for menu-based tools and simple workflows
          </p>
        </div>

        {/* Service 3*/}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Basic SQL Queries</h3>
          <p style={styles.cardText}>
            Handling basic CRUD operations on database tables using SQL
          </p>
        </div>

      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    backgroundColor: "#FDF7FF",
    minHeight: "100vh",
  },
  title: {
    textAlign: "center",
    fontSize: "32px",
    marginBottom: "30px",
    color: "#7A4BA0",
  },
  servicesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "20px",
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: "20px",
    borderRadius: "12px",
    border: "1px solid #E8D9F1",
    boxShadow: "0 4px 10px rgba(150, 120, 180, 0.15)",
  },
  cardTitle: {
    color: "#8A5BB7",
    marginBottom: "10px",
  },
  cardText: {
    color: "#555",
    fontSize: "0.95rem",
    lineHeight: "1.4",
  },
};