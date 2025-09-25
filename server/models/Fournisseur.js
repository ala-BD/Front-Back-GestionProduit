const mongoose = require('mongoose');

const fournisseurSchema = new mongoose.Schema({
  // Champs de base
  nom: {
    type: String,
    required: true
  },
  prenom: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  mdp: {
    type: String,
    required: true
  },
  adresse: {
    rue: { type: String, required: true },
    ville: { type: String, required: true },
    codePostal: { type: String, required: true },
    pays: { type: String, required: true }
  },
  statut: {
    type: String,
    enum: ['actif', 'inactif', 'bloqué'],
    default: 'actif'
  },

  // Champs spécifiques au fournisseur
  nomentreprise: {
    type: String,
    required: true
  },
  sirete: {
    type: String,
    required: true,
    unique: true
  },
  contactprincipal: {
    type: String,
    required: true
  }
}, { timestamps: true });

const Fournisseur = mongoose.model('Fournisseur', fournisseurSchema);

module.exports = Fournisseur;
