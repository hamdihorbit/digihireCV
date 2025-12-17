import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // Import des styles Bootstrap
import UserModal from '../components/UserModal'; // Assurez-vous que UserModal est correctement importé
import UserList from '../components/UserList';
import NavComp from '../components/NavComp';
import ProfileBar from '../components/ProfileBar';
import { Sidebar, Menu, MenuItem, SubMenu } from 'react-pro-sidebar';
import { FaUsers , FaWpforms , FaRegCalendarAlt, FaBook } from "react-icons/fa";

import "../Sidebar.css"

const DashboardAdmin = () => {
  const [showModal, setShowModal] = useState(false); // Contrôle de l'ouverture du modal

  const handleShow = () => setShowModal(true);  // Ouvrir le modal
  const handleClose = () => setShowModal(false); // Fermer le modal

  return (
    <>
    <div>
        <ProfileBar/>

    </div>
    <></>
    <div style={styles.container}>
  




      {/* Main Layout */}
      <div style={styles.main}>
        {/* Sidebar */}
 <Sidebar
      collapsedWidth="80px"
      width="250px"
      style={{ background: "linear-gradient(135deg, #1e1e2f, #2a2a4a)"}}
    >
      <Menu iconShape="square" className="modern-sidebar">
        <MenuItem icon={<FaUsers  />}>Users</MenuItem>
        <MenuItem icon={<FaWpforms  />}>Tests</MenuItem>
        <MenuItem icon={<FaBook />}>About us</MenuItem>
        <MenuItem icon={<FaRegCalendarAlt />}>FAQ</MenuItem>
      </Menu>
    </Sidebar>

        {/* Content Area */}
        <main style={styles.content}>
          {/* Button to Add User is now above User List */}
          <h2 style={styles.contentHeader}>welcome to admin dashboard</h2>
          <button style={styles.addButton} onClick={handleShow}>
            Ajout User
          </button>

          <UserList />
        </main>
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>&copy; DigiHire Solution. All Rights Reserved.</p>
      </footer>

      {/* Modal for adding a user */}
      <UserModal showModal={showModal} handleClose={handleClose} onUserCreated={handleClose} />
    </div>
    </>
  );
};

// Styles inline
const styles = {
  container: {
    fontFamily: "'Roboto', sans-serif",
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    backgroundColor: "#f4f6f9",
    color: "#4a4a4a",
  },
  navbar: {
    display: "flex",
    justifyContent: "center", // Centrer le contenu horizontalement
    alignItems: "center", // Aligner verticalement
    backgroundColor: "#343a40",
    color: "#fff",
    padding: "15px 30px",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
  },
  navbarBrand: {
    fontFamily: "'Times New Roman', serif", // Police romaine
    fontSize: "24px",
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: "1px",
  },
  navLinks: {
    display: "flex",
    gap: "20px",
  },
  navLink: {
    color: "#ddd",
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "500",
    transition: "color 0.3s",
    cursor: "pointer",
  },
  main: {
    display: "flex",
    flex: 1,
    overflow: "hidden",
  },
  sidebar: {
    width: "220px",
    backgroundColor: "#ffffff", // Clean white
    padding: "20px",
    marginBottom:"30px",
    borderRight: "1px solid #ddd",
    boxShadow: "2px 0 4px rgba(0, 0, 0, 0.1)", // Subtle shadow for the sidebar
  },
  menu: {
    listStyle: "none",
    padding: 0,
  },
  menuItem: {
    padding: "12px 20px",
    marginBottom: "10px",
    fontSize: "16px",
    fontWeight: "500",
    color: "#4a4a4a",
    backgroundColor: "#f8f9fa",
    borderRadius: "6px",
    transition: "all 0.3s",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
  },
  menuItemHover: {
    backgroundColor: "#007BFF", // Highlight on hover
    color: "#fff",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
  },
  menuItemIcon: {
    marginRight: "10px",
  },
  content: {
    flex: 1,
    padding: "30px",
    overflowY: "auto",
    backgroundColor: "#f4f6f9",
  },
  contentHeader: {
    marginBottom: "20px",
    fontSize: "22px",
    fontWeight: "bold",
    color: "#333",
  },
  footer: {
    textAlign: "center",
    padding: "15px",
    backgroundColor: "#343a40",
    color: "#fff",
    fontSize: "14px",
    boxShadow: "0 -2px 4px rgba(0, 0, 0, 0.1)",
  },
  addButton: {
    position: 'absolute',
    right: '20px',
    padding: '12px 24px',
    backgroundColor: 'linear-gradient(90deg, #4caf50, #81c784)',
    color: '#fff',
    fontSize: '16px',
    fontWeight: 'bold',
    border: 'none',
    borderRadius: '30px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  addButtonHover: {
    transform: 'scale(1.05)',
    boxShadow: '0 6px 10px rgba(0, 0, 0, 0.15)',
  },
};

export default DashboardAdmin;
