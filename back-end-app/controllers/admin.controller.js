// controllers/adminController.js
const Admin = require('../models/Admin.model');
const Recruteur = require('../models/Recruteur.model');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Créer un compte recruteur
const createRecruiterAccount = async (req, res) => {
  try {
    const { firstName, lastName, email, password, entreprise } = req.body;

    const userExists = await Recruteur.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, message: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newRecruiter = new Recruteur({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      entreprise,
      role: 'Recruteur'
    });

    await newRecruiter.save();
    res.status(201).json({ success: true, message: 'Recruiter account created successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Mettre à jour un compte recruteur
const updateRecruiterAccount = async (req, res) => {
  try {
    const { id } = req.params;
    const { firstName, lastName, email, entreprise } = req.body;

    const updatedRecruiter = await Recruteur.findByIdAndUpdate(
      id,
      { firstName, lastName, email, entreprise },
      { new: true }
    );

    if (!updatedRecruiter) {
      return res.status(404).json({ success: false, message: 'Recruiter not found' });
    }

    res.status(200).json({ success: true, message: 'Recruiter account updated successfully', data: updatedRecruiter });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Supprimer un compte recruteur
const deleteRecruiterAccount = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedRecruiter = await Recruteur.findByIdAndDelete(id);

    if (!deletedRecruiter) {
      return res.status(404).json({ success: false, message: 'Recruiter not found' });
    }

    res.status(200).json({ success: true, message: 'Recruiter account deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Récupérer les informations d'un compte recruteur
const getRecruiterAccount = async (req, res) => {
  try {
    const { id } = req.params;

    const recruiter = await Recruteur.findById(id);

    if (!recruiter) {
      return res.status(404).json({ success: false, message: 'Recruiter not found' });
    }

    res.status(200).json({ success: true, data: recruiter });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Exporter les fonctions pour les utiliser dans les routes
module.exports = {createRecruiterAccount,updateRecruiterAccount,deleteRecruiterAccount,getRecruiterAccount};
