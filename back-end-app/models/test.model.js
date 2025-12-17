// models/Test.model.js
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const testSchema = new Schema({
  titre: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  heure: { type: String, required: true },
  duree: { type: String, required: true }
});

const Test = mongoose.model('Test', testSchema);
module.exports = Test;
