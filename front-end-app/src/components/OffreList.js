import React, { useEffect, useState } from 'react';

const OffreList = () => {
  const [offres, setOffres] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/offres')
      .then((res) => res.json())
      .then((data) => setOffres(data))
      .catch((err) => console.error('Erreur lors du chargement des offres:', err));
  }, []);

  return (
    <div style={styles.listContainer}>
      <h3>Liste des Offres</h3>
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Titre</th>
            <th>Description</th>
            <th>Date d'expiration</th>
          </tr>
        </thead>
        <tbody>
          {offres.map((offre, index) => (
            <tr key={index}>
              <td>{offre.titre}</td>
              <td>{offre.description}</td>
              <td>{new Date(offre.dateExpiration).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};



const styles = {
  listContainer: {
    marginTop: '20px',
    padding: '20px',
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    border: '1px solid #ddd',
  },
  tableCell: {
    padding: '10px',
    border: '1px solid #ddd',
  },
};

export default OffreList;
