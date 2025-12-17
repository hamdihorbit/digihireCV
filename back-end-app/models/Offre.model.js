// models/Offre.model.js
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const offreSchema = new Schema({
  titre: { type: String, required: true },
  description: { type: String, required: true },
  datePublication: { type: Date, required: true },
  dateExpiration: { type: Date, required: true },
  recruterId: { type: Schema.Types.ObjectId, ref: 'User', required: true }
});

const Offre = mongoose.model('Offre', offreSchema);
module.exports = Offre;
