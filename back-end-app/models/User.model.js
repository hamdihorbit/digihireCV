const mongoose = require('mongoose')

const schema  = mongoose.Schema({ firstName: { type: String, required: true },
     lastName: { type: String, required: true }, 
     email: { type: String, required: true, unique: true }, 
     password: { type: String, required: true }, 
     role: { type: String, required: true }, 
     resetCode: { type: Number } ,
      entreprise: { type: String}},
      { discriminatorKey: 'role' }

);

module.exports = mongoose.model('User' , schema)