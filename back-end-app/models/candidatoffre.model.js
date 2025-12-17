const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const candidatoffre= new Schema({
    
    candidateId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    offerId: { type: Schema.Types.ObjectId, ref: 'Offre', required: true }


})

const candidateOffer = mongoose.model('candidatoffre', candidatoffre);
module.exports = candidateOffer;