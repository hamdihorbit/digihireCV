// models/Candidat.model.js
const mongoose = require('mongoose');
const User = require('./User.model');

const candidatSchema = new mongoose.Schema({
  cv: { type: String },
  informationsPersonnelles: { type: String },
  experiencesProfessionnelles: { type: String },
  competences: { type: String },
  formations: { type: String },
  certifications: { type: String }
});

const Candidat = User.discriminator('Candidat', candidatSchema);
module.exports = Candidat;
