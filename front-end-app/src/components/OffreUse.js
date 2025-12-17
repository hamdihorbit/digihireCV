// OffreUse.js
import React, { useState } from 'react';

const OffreUse = ({ onClose, onSave }) => {
  const [offre, setOffre] = useState({
    titre: '',
    description: '',
    dateExpiration: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setOffre({ ...offre, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSave) {
      onSave(offre);
      setOffre({ titre: '', description: '', dateExpiration: '' }); // Reset form
      onClose(); // Close the form after save
    }
  };

  return (
    <div style={styles.formContainer}>
      <h3>Ajouter une nouvelle offre</h3>
      <form onSubmit={handleSubmit}>
        <div style={styles.formGroup}>
          <label style={styles.label}>Titre :</label>
          <input
            type="text"
            name="titre"
            value={offre.titre}
            onChange={handleChange}
            style={styles.input}
            required
          />
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}>Description :</label>
          <textarea
            name="description"
            value={offre.description}
            onChange={handleChange}
            style={styles.textarea}
            required
          />
        </div>
        <div style={styles.formGroup}>
          <label style={styles.label}>Date d'expiration :</label>
          <input
            type="date"
            name="dateExpiration"
            value={offre.dateExpiration}
            onChange={handleChange}
            style={styles.input}
            required
          />
        </div>
        <button type="submit" style={styles.submitButton}>Ajouter</button>
        <button type="button" style={styles.cancelButton} onClick={onClose}>Annuler</button>
      </form>
    </div>
  );
};

const styles = {
  formContainer: {
    marginTop: '20px',
    padding: '20px',
    backgroundColor: '#fff',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  },
  formGroup: {
    marginBottom: '15px',
  },
  label: {
    display: 'block',
    marginBottom: '5px',
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
  },
  textarea: {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    minHeight: '100px',
  },
  submitButton: {
    padding: '10px 20px',
    backgroundColor: '#4caf50',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  cancelButton: {
    padding: '10px 20px',
    backgroundColor: '#f44336',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginLeft: '10px',
  },
};

export default OffreUse;
