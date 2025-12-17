import React, { useState } from 'react';

function UserForm({ onUserCreated }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [entreprise, setEntreprise] = useState('');
  const [cv, setCv] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation des champs obligatoires
    if (!firstName || !lastName || !email || !password || !role) {
      setErrorMessage('Tous les champs doivent être remplis.');
      return;
    }

    // Validation du CV si le rôle est "candidate"
    if (role === 'candidate' && !cv) {
      setErrorMessage('Le champ CV est obligatoire pour les candidats.');
      return;
    }

    // Création de l'utilisateur
    const newUser = { firstName, lastName, email, password, role, entreprise, cv };

    fetch('http://localhost:5000/create_user', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newUser),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          alert('Utilisateur créé avec succès!');
          if (onUserCreated) {
            onUserCreated(); // Mettre à jour la liste des utilisateurs dans le parent si nécessaire
          }
        } else {
          setErrorMessage('Erreur lors de la création de l\'utilisateur.');
        }
      })
      .catch((error) => {
        console.error('Erreur:', error);
        setErrorMessage('Erreur réseau, veuillez réessayer.');
      });
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Créer un utilisateur</h2>
      <form onSubmit={handleSubmit} className="border p-4 rounded shadow-lg">
        {errorMessage && (
          <div className="alert alert-danger" role="alert">
            {errorMessage}
          </div>
        )}

        <div className="mb-3">
          <label htmlFor="firstName" className="form-label">Prénom</label>
          <input
            type="text"
            className="form-control"
            id="firstName"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="lastName" className="form-label">Nom</label>
          <input
            type="text"
            className="form-control"
            id="lastName"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label">Mot de passe</label>
          <input
            type="password"
            className="form-control"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="role" className="form-label">Rôle</label>
          <select
            id="role"
            className="form-select"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          >
            <option value="">Sélectionner un rôle</option>
            <option value="recruteur">Recruteur</option>
            <option value="candidate">Candidat</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        {/* Affiche le champ entreprise si le rôle est 'admin' ou 'recruteur' */}
        {(role === 'recruteur' || role === 'admin') && (
          <div className="mb-3">
            <label htmlFor="entreprise" className="form-label">Entreprise</label>
            <input
              type="text"
              className="form-control"
              id="entreprise"
              value={entreprise}
              onChange={(e) => setEntreprise(e.target.value)}
            />
          </div>
        )}

        {/* Affiche le champ cv si le rôle est 'candidate' */}
        {role === 'candidate' && (
          <div className="mb-3">
            <label htmlFor="cv" className="form-label">CV</label>
            <input
              type="text"
              className="form-control"
              id="cv"
              value={cv}
              onChange={(e) => setCv(e.target.value)}
            />
          </div>
        )}

        <button type="submit" className="btn btn-primary w-100">Créer</button>
      </form>
    </div>
  );
}

export default UserForm;
