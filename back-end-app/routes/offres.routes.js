const express = require('express');
const offreController = require('../controllers/offre.controller');

const router = express.Router();

// Créer une offre
router.post('/', offreController.create_offre);

router.get('/',offreController.get_all);

// Mettre à jour une offre
router.put('/:id', offreController.update_offre);

// Supprimer une offre
router.delete('/:id', offreController.remove_offre);

module.exports = router;
