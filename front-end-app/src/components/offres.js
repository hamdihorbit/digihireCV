import React from 'react';
import OffreList from './OffreList';
import OffreCreate from './OffreUse';

const offres = () => {
  return (
    <div>
      <h1>Offres</h1>
      
      {/* Formulaire pour créer une nouvelle offre */}
      <OffreCreate />

      <hr /> {/* Séparateur pour séparer le formulaire de la liste */}

      {/* Liste des offres existantes */}
      <OffreList />
    </div>
  );
};

export default offres;
