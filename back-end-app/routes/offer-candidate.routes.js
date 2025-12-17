const express = require('express');
const offerCandidateController = require('../controllers/offer-candidate.controller');

const router = express.Router();

// Associer un candidat à une offre
router.post('/', offerCandidateController.create_offre_candidate);

// Obtenir toutes les offres avec leurs candidats
router.get('/', offerCandidateController.getAllOfferWithTheirCandidates);

module.exports = router;
