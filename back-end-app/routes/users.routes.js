const express = require('express');
const userController = require('../controllers/users.controller');

const router = express.Router();

// Obtenir tous les utilisateurs
router.get('/', userController.getAll);

// Créer un nouvel utilisateur
router.post('/', userController.create);

// Mettre à jour un utilisateur
router.put('/:id', userController.update);

// Supprimer un utilisateur
router.delete('/:id', userController.remove);

module.exports = router;
