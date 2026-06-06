import logo from '../src/assets/logo.png'; //my logo
import React from 'react';
import { Link, Outlet } from 'react-router-dom';
export default function Layout() {
    return (
        <>
         <header style={styles.header}>
        <img src={logo} style={styles.logo} />
         <h1 style={styles.title}>My Portfolio</h1>
           
            <nav style={styles.nav}>
                <Link style={styles.link} to="/">Home</Link>
                <Link style={styles.link} to="/about">About</Link>
                <Link style={styles.link} to="/education">Education</Link>
                <Link style={styles.link} to="/project">Project</Link>
                <Link style={styles.link} to="/contact">Contact</Link>
                <Link style={styles.link} to="/services">Services</Link>
            </nav>
            </header>
            <main style={styles.main}>
  <Outlet />
</main>
</>

    );
}
const styles = {
    header: {
        padding: "20px",
        backgroundColor: "#FFE5D9",
        borderBottom: "2px solid #FFB3C6",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
    },
    logo: {
        width: "60px",
        height: "60px",
        borderRadius: "50%",
    },
    title: {
        margin: 0,
        fontSize: "28px",
        fontWeight: "bold",
        color: "#333333"
    },
    nav: {
        marginTop: "10px",
        display: "flex",
        gap: "20px"
    },
    link: {
        textDecoration: "none",
        color: "#555555",
        fontWeight: "500",
        padding: "6px 12px",
        borderRadius: "8px",
        transition: "0.3s",
    },
    main: {
        padding: "20px",
    }

};