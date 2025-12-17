// models/CV.model.js
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const cvSchema = new Schema({
  nomComplet: { type: String, required: true },
  email: { type: String, required: true },
  telephone: { type: Number, required: true },
  adresse: { type: String, required: true },
  resume: { type: String },
  experiencesProfessionnelles: { type: String },
  competences: { type: String },
  formations: { type: String },
  projets: { type: String },
  langues: { type: String },
  centresDinteret: { type: String }
});

const CV = mongoose.model('CV', cvSchema);
module.exports = CV;
