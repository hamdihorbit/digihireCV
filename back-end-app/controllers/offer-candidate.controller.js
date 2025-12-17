const candidateOffer = require('../models/candidatoffre.model')
const OffreCandidateModel = require ('../models/candidatoffre.model')
const OffreModel = require ('../models/Offre.model')


const create_offre_candidate = async (req, res) => {
    let offreCandidate= new OffreCandidateModel(req.body)
    try {
      await offreCandidate.save()
      res.send(offreCandidate)
    } catch (err) {
      res.status(400).send(err)
    }
  }


  const getAllOfferWithTheirCandidates = async (req, res) => {
    try {
      // Fetch all offers
      const offers = await OffreModel.find()
        .populate('recruterId', 'name email') // Populate userId with specific fields
        .lean(); // Convert Mongoose document to plain JS object for modification
  
      // Fetch candidate offers
      const candidateOffers = await candidateOffer.find().populate('candidateId', 'name email');
  
      // Attach candidate IDs to their respective offers
      const offersWithCandidates = offers.map((offer) => {
        const candidates = candidateOffers
          .filter((co) => co.offerId.toString() === offer._id.toString())
          .map((co) => co.candidateId); 
  
        return {
          ...offer,
          candidates
        };
      });
  
      res.status(200).json(offersWithCandidates);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'An error occurred while fetching offers.' });
    }
  };
  



  module.exports = {create_offre_candidate,getAllOfferWithTheirCandidates}