// DashboardRecruteur.js
import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import OffreList from '../components/OffreList';
import ProfileBar from '../components/ProfileBar';
import OffreUse from '../components/OffreUse';  // Importer le composant OffreUse
import { Sidebar, Menu, MenuItem } from 'react-pro-sidebar';
import { FaBriefcase, FaUsers, FaRegCalendarAlt, FaQuestionCircle } from "react-icons/fa";
import "../Sidebar.css";

const DashboardRecruteur = () => {
  const [showForm, setShowForm] = useState(false);
  const [offres, setOffres] = useState([]);
  
  const handleShowForm = () => setShowForm(true);
  const handleCloseForm = () => setShowForm(false);

  const handleSaveOffre = (newOffre) => {
    setOffres([...offres, newOffre]);
  };

  return (
    <>
      <div>
        <ProfileBar />
      </div>

      <div style={styles.container}>
        <div style={styles.main}>
          <Sidebar
            collapsedWidth="80px"
            width="250px"
            style={{ background: "linear-gradient(135deg, #1e1e2f, #2a2a4a)" }}
          >
            <Menu iconShape="square" className="modern-sidebar">
              <MenuItem icon={<FaBriefcase />}>Offres d'Emploi</MenuItem>
              <MenuItem icon={<FaUsers />}>Candidatures</MenuItem>
              <MenuItem icon={<FaRegCalendarAlt />}>Calendrier</MenuItem>
              <MenuItem icon={<FaQuestionCircle />}>FAQ</MenuItem>
            </Menu>
          </Sidebar>

          <main style={styles.content}>
            <h2 style={styles.contentHeader}>Bienvenue sur le Dashboard Recruteur</h2>
            <button style={styles.addButton} onClick={handleShowForm}>Ajouter Offre</button>

            {/* Afficher le formulaire ou la liste des offres en fonction de l'état */}
            {showForm ? (
              <OffreUse onClose={handleCloseForm} onSave={handleSaveOffre} />
            ) : (
              <OffreList offres={offres} />
            )}
          </main>
        </div>

        <footer style={styles.footer}>
          <p>&copy; DigiHire Solution. All Rights Reserved.</p>
        </footer>
      </div>
    </>
  );
};

const styles = {
  container: {
    fontFamily: "'Roboto', sans-serif",
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    backgroundColor: "#f4f6f9",
    color: "#4a4a4a",
  },
  main: {
    display: "flex",
    flex: 1,
    overflow: "hidden",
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
  addButton: {
    padding: "12px 24px",
    backgroundColor: "linear-gradient(90deg, #4caf50, #81c784)",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "bold",
    border: "none",
    borderRadius: "30px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  footer: {
    textAlign: "center",
    padding: "15px",
    backgroundColor: "#343a40",
    color: "#fff",
    fontSize: "14px",
    boxShadow: "0 -2px 4px rgba(0, 0, 0, 0.1)",
  },
};

export default DashboardRecruteur;
