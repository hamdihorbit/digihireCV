
const userRoutes = require('./routes/users.routes');
const cvRoutes = require('./routes/cv.routes');
const offreRoutes = require('./routes/offres.routes');
const authRoutes = require('./routes/auth.routes');
const offerCandidateRoutes = require('./routes/offer-candidate.routes');

module.exports = (server) => {
   
    server.use('/users', userRoutes);
    server.use('/cv', cvRoutes);
    server.use('/offres', offreRoutes);
    server.use('/auth', authRoutes);
    server.use('/offer-candidate', offerCandidateRoutes);
};
