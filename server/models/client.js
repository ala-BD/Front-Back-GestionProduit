const mongoose = require('mongoose');

const adresseSchema = new mongoose.Schema({
  rue: { type: String },
  ville: { type: String },
  codePostal: { type: String },
  pays: { type: String }
}, { _id: false });

const clientSchema = new mongoose.Schema({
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
  adresse: adresseSchema,
  statut: {
    type: String,
    enum: ['actif', 'inactif', 'bloqué'],
    default: 'actif'
  }
}, { timestamps: true });

const Client = mongoose.model('Client', clientSchema);

module.exports = Client;
