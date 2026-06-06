// About page updated
import picture from './assets/picture.jpg'; //my picture
import myPDF from './assets/Resume_portfolio.pdf'; //my resume
export default function About() {
    return (
        <div style={styles.container}>
      <img src={picture} alt="Picture" style={styles.image} />

      <h1 style={styles.name}>Gayathri Rajagopal</h1>

      
      <p style={styles.text}> 
        I'm an inquisitive and dynamic learner, ready to dive into the world of algorithms and syntaxes. I am open to explore new ideas and build things with a human touch.
      </p> 

       <a 
        href={myPDF} 
        target="_blank" 
        rel="noopener noreferrer" 
        style={{ display: "block", marginTop: "20px", fontSize: "18px", color: "#FF69B4" }}
      >
        View My Resume (PDF)
      </a> 
    </div>
    ); 
}
const styles = {
  container: {
    padding: "40px",
    textAlign: "center",
    maxWidth: "700px",
    margin: "0 auto"
  },
  image: {
    width: "180px",
    height: "180px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "20px",
    border: "4px solid #FFB3C6"
  },
  name: {
    fontSize: "32px",
    fontWeight: "bold",
    marginBottom: "15px",
    color: "#333"
  },
  text: {
    fontSize: "18px",
    lineHeight: "1.6",
    color: "#555"
  }
};