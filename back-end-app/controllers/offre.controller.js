const OffreModel = require('../models/Offre.model');

const create_offre = async (req, res) => {
  try {
    let offre = new OffreModel(req.body);
    await offre.save();
    res.status(201).json({ message: 'Offre created successfully', data: offre });
  } catch (err) {
    res.status(400).json({ message: 'Error creating offre', error: err.message });
  }
};

const get_all = async (req, res) => {
  try {
    const offres = await OffreModel.find();
    res.json({ message: 'Offres retrieved successfully', data: offres });
  } catch (err) {
    res.status(400).json({ message: 'Error retrieving offres', error: err.message });
  }
};

const update_offre = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedOffre = await OffreModel.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true, // Ensures updates adhere to schema validations
    });
    if (!updatedOffre) {
      return res.status(404).json({ message: 'Offre not found' });
    }
    res.json({ message: 'Offre updated successfully', data: updatedOffre });
  } catch (err) {
    res.status(400).json({ message: 'Error updating offre', error: err.message });
  }
};

const remove_offre = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedOffre = await OffreModel.findByIdAndDelete(id);
    if (!deletedOffre) {
      return res.status(404).json({ message: 'Offre not found' });
    }
    res.json({ message: 'Offre deleted successfully', data: deletedOffre });
  } catch (err) {
    res.status(400).json({ message: 'Error deleting offre', error: err.message });
  }
};

module.exports = { create_offre, get_all, update_offre, remove_offre };
