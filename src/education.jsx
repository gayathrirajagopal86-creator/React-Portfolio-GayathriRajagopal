export default function Education() {
    return (
    <div style={styles.container}>
      <h1 style={styles.heading}>My Educational Qualifications</h1>

      <div style={styles.card}>
        <h2 style={styles.degree}>Bachelor of Technology in Information Technology</h2>
        <p style={styles.school}>Anna University, India</p>
        <p style={styles.year}>2004 – 2008</p>
        
      </div> 

      <div style={styles.card}>
        <h2 style={styles.degree}>Diploma in Software Engineering Technician</h2>
        <p style={styles.school}>Centennial College, Canada</p>
        <p style={styles.year}>2026 – 2027</p>
        
      </div>
    </div>
  ); // my degree and diploma, place of study, and the years of study
}
const styles = {
  container: {
    padding: "40px",
    maxWidth: "800px",
    margin: "0 auto"
  },
  heading: {
    fontSize: "32px",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: "30px",
    color: "#333"
  },
  card: {
    backgroundColor: "#FFE5D9",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
    border: "2px solid #FFB3C6"
  },
  degree: {
    fontSize: "22px",
    fontWeight: "bold",
    marginBottom: "8px",
    color: "#333"
  },
  school: {
    fontSize: "18px",
    fontWeight: "500",
    color: "#555",
    marginBottom: "4px"
  },
  year: {
    fontSize: "16px",
    color: "#777",
    marginBottom: "12px"
  },
  text: {
    fontSize: "16px",
    lineHeight: "1.6",
    color: "#444"
  }
};