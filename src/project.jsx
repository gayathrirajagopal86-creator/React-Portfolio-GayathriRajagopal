import java from './assets/java.png';
import react from './assets/react.png';
import sql from './assets/sql.png';
export default function Project() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>My Projects</h1>

      <div style={styles.projectGrid}>
        
        
        {/* Project 1*/}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Personal Portfolio Website</h3>
          <p style={styles.cardText}>
            I am currently learning and practising building a personal portfolio site with navigation bar, routing, forms, etc. I use HTML, CSS, JavaScript, React, Vite.
          </p>
        </div>

        {/* Project 2*/}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Food Delivery Rider Application</h3>
          <p style={styles.cardText}>
            I am developing a Java console application using object-oriented concepts, constructor overloading, encapsulation using setters and getters, etc, for maintaining rider records.
          </p>
        </div>

        {/* Project 3*/}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Employee Database Management</h3>
          <p style={styles.cardText}>
            I created and managed an employee database using basic SQL commands to create tables, insert, update and delete records, and retrieve data.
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
  projectGrid: {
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