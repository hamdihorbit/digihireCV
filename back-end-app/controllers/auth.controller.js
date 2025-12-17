const bcrypt = require('bcryptjs');
const UserModel = require('../models/User.model');
const jwt = require('jsonwebtoken');

// Contrôleur pour l'inscription
exports.register = (req, res) => {
  // Récupération des données du corps de la requête
  const { firstName, lastName, email, password, role } = req.body;

  // Vérification si l'email existe déjà
  UserModel.findOne({ email })
    .then(user => {
      if (user) {
        return res.status(422).send({ message: 'Email déjà utilisé' });
      }

      // Génération du salt pour le hachage du mot de passe
      bcrypt.genSalt(10)
        .then(salt => {
          // Hachage du mot de passe
          bcrypt.hash(password, salt)
            .then(hashedPassword => {
              // Création d'un nouvel utilisateur
              const newUser = new UserModel({
                firstName,
                lastName,
                email,
                password: hashedPassword,
                role: role || 'candidat', // rôle par défaut 'candidat'
              });

              // Sauvegarde de l'utilisateur dans la base de données
              newUser.save()
                .then(() => res.status(201).send({ message: 'Inscription réussie', user: newUser }))
                .catch(err => res.status(500).send({ message: 'Erreur lors de l\'inscription', error: err }));
            })
            .catch(err => res.status(500).send({ message: 'Erreur lors du hachage du mot de passe', error: err }));
        })
        .catch(err => res.status(500).send({ message: 'Erreur lors de la génération du salt', error: err }));
    })
    .catch(err => res.status(500).send({ message: 'Erreur lors de la vérification de l\'email', error: err }));
};

// Contrôleur pour la connexion
exports.login = async (req, res) => {
  const { email, password } = req.body;

  // Vérification si les champs sont fournis
  if (!email || !password) {
    return res.status(400).send({ message: 'Email et mot de passe requis' });
  }

  try {
    // Recherche de l'utilisateur dans la base de données
    const user = await UserModel.findOne({ email });

    // Vérification si l'utilisateur existe et si le mot de passe est valide
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).send({ message: 'Identifiants invalides' });
    }

    // Génération du token JWT avec une durée de validité de 1 heure
    const token = jwt.sign({ _id: user._id, email: user.email, role: user.role }, process.env.SECRET, { expiresIn: '1h' });

    // Envoi du token et des informations de l'utilisateur
    res.status(200).send({ token, connectedUser: user });
  } catch (err) {
    console.error(err);
    res.status(500).send({ message: 'Erreur lors de la connexion', error: err });
  }
};
