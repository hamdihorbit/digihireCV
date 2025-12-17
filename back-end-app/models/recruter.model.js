// models/Recruteur.model.js
const mongoose = require('mongoose');
const User = require('./User.model');

const recruteurSchema = new mongoose.Schema({
  entreprise: { type: String, required: true }
});

const Recruteur = User.discriminator('Recruteur', recruteurSchema);
module.exports = Recruteur;
