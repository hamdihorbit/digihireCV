const mongoose = require('mongoose')
const UserModel = require('./User.model')

const schema  = mongoose.Schema({
    description : String,
    user_id : {type : mongoose.Types.ObjectId , ref:UserModel}
})

module.exports = mongoose.model('Experience' , schema)