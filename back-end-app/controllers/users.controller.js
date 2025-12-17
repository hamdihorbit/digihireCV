const UserModel = require("../models/User.model")
const bcrypt = require('bcryptjs');
const Test = require('../models/Test.model');



const getAll = async (req, res) => {
  let users = await UserModel.find()
  res.send(users)
}

const create = async (req, res) => {
  let user = new UserModel(req.body)

  const { firstName, lastName, email, password, role , entreprise} = req.body;




  const hashedPassword = await bcrypt.hash(user.password, 10);

const candidateUser = new UserModel({
firstName, lastName, email, password : hashedPassword, role

});

const recruterUser = new UserModel({
  firstName, lastName, email, password : hashedPassword, role, entreprise
  
  });

  const adminUser = new UserModel({
    firstName, lastName, email, password : hashedPassword, role , entreprise
    
    });

  try {

    if (role === 'recruteur') {
      await recruterUser.save()
      res.send(recruterUser)
    } else if (role === 'candidate') {
      await candidateUser.save()
      res.send(candidateUser)
    } else if (role === 'admin') {
        await adminUser.save()
      res.send(adminUser)
    } else {
      res.status(400).send('Invalid role')
    }

  } catch (err) {
    res.status(400).send(err)
  }
}

const update = (req,res)=>{
  UserModel.updateOne({_id : req.params.id} ,req.body)
  .then(result=>res.send(result))
  .catch(err=>res.status(444).send(err))
}

const remove = (req,res)=>{
  UserModel.deleteOne({_id : req.params.id})
  .then(result=>res.send(result))
  .catch(err=>res.status(444).send(err))
}
// controllers/adminController.js


require('dotenv').config();


// Créer un test
const createTest = async (req, res) => {
  try {
    const { titre, description, date, heure, duree } = req.body;

    const newTest = new Test({
      titre,
      description,
      date,
      heure,
      duree
    });

    await newTest.save();
    res.status(201).json({ success: true, message: 'Test created successfully', data: newTest });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Lire tous les tests
const getTests = async (req, res) => {
  try {
    const tests = await Test.find();
    res.status(200).json({ success: true, data: tests });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Lire un test par ID
const getTestById = async (req, res) => {
  try {
    const { id } = req.params;
    const test = await Test.findById(id);
    if (!test) {
      return res.status(404).json({ success: false, message: 'Test not found' });
    }
    res.status(200).json({ success: true, data: test });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Mettre à jour un test
const updateTest = async (req, res) => {
  try {
    const { id } = req.params;
    const { titre, description, date, heure, duree } = req.body;

    const updatedTest = await Test.findByIdAndUpdate(
      id,
      { titre, description, date, heure, duree },
      { new: true }
    );

    if (!updatedTest) {
      return res.status(404).json({ success: false, message: 'Test not found' });
    }

    res.status(200).json({ success: true, message: 'Test updated successfully', data: updatedTest });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Supprimer un test
const deleteTest = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTest = await Test.findByIdAndDelete(id);

    if (!deletedTest) {
      return res.status(404).json({ success: false, message: 'Test not found' });
    }

    res.status(200).json({ success: true, message: 'Test deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};



// Exporter les fonctions pour les utiliser dans les routes
module.exports = { getAll, create ,update , remove,createTest, getTests, getTestById, updateTest, deleteTest }