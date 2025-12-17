// models/Certification.model.js
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const certificationSchema = new Schema({
  titre: { type: String, required: true },
  description: { type: String, required: true },
  dateEmission: { type: Date, required: true }
});

const Certification = mongoose.model('Certification', certificationSchema);
module.exports = Certification;
