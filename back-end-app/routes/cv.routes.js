const express = require('express');
const CvController = require('../controllers/Cv.controller');

const router = express.Router();

// Obtenir tous les CV
router.get('/', CvController.getAll);

// Créer un CV
router.post('/', CvController.create);

// Mettre à jour un CV
router.put('/:id', CvController.update);

// Supprimer un CV
router.delete('/:id', CvController.remove);

module.exports = router;
