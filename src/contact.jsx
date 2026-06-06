// Final cleanup
import { useState } from "react"; //to store and update user data
import { useNavigate } from "react-router-dom"; //redirect after submitting

export default function Contact() {
  const navigate = useNavigate(); 

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    message: ""
  });

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value }); //update appropriate fields
  }

  function handleSubmit(e) {
    e.preventDefault(); //capture data and show alert

    console.log("Form Submitted:", formData);

    alert("Thank you for your message! We will be in touch with you shortly.");

    navigate("/"); // Redirect to Home page
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Contact Me</h1>

      <div style={styles.wrapper}>

        {/* Contact Information Panel */}
        <div style={styles.infoPanel}>
          <h2 style={styles.infoTitle}>My Contact Information</h2>
          <p style={styles.infoText}><strong>Name:</strong> Gayathri Rajagopal</p>
          <p style={styles.infoText}><strong>E-mail:</strong> gayathri.rajagopal86@gmail.com</p>
          <p style={styles.infoText}><strong>Location:</strong> Scarborough, ON, Canada</p>
        </div>

        {/* Contact Form */}
        <form style={styles.form} onSubmit={handleSubmit}>
          <h2 style={styles.formTitle}>Enter your message!</h2>

          <div style={styles.row}>
            <input
              style={styles.input}
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              required
            />

            <input
              style={styles.input}
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </div>

          <input
            style={styles.input}
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <input
            style={styles.input}
            type="email"
            name="email"
            placeholder="E-mail"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <textarea
            style={styles.textarea}
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button style={styles.button} type="submit">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    backgroundColor: "#FDF7FF",
    minHeight: "100vh"
  },
  title: {
    textAlign: "center",
    fontSize: "32px",
    marginBottom: "30px",
    color: "#7A4BA0"
  },
  wrapper: {
    display: "flex",
    gap: "30px",
    justifyContent: "center",
    flexWrap: "wrap"
  },
  infoPanel: {
    backgroundColor: "#FFE5F1",
    padding: "25px",
    borderRadius: "12px",
    width: "300px",
    border: "2px solid #FFB3D1",
    boxShadow: "0 4px 10px rgba(255, 150, 200, 0.2)"
  },
  infoTitle: {
    marginBottom: "15px",
    color: "#A64CA6"
  },
  infoText: {
    fontSize: "16px",
    color: "#444",
    marginBottom: "8px"
  },
  form: {
    backgroundColor: "#FFE5D9",
    padding: "25px",
    borderRadius: "12px",
    width: "350px",
    border: "2px solid #FFB3C6",
    boxShadow: "0 4px 10px rgba(255, 150, 180, 0.2)"
  },
  formTitle: {
    marginBottom: "15px",
    color: "#A64CA6",
    textAlign: "center"
  },
  row: {
    display: "flex",
    gap: "10px",
    marginBottom: "15px"
  },
  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #FFB3C6",
    fontSize: "16px",
    marginBottom: "15px"
  },
  textarea: {
    width: "100%",
    height: "120px",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #FFB3C6",
    fontSize: "16px",
    marginBottom: "15px"
  },
  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#FFB3C6",
    border: "none",
    borderRadius: "8px",
    fontSize: "18px",
    fontWeight: "bold",
    color: "#333",
    cursor: "pointer"
  }
};