const mongoose = require('mongoose');

const produitSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  prix: {
    type: Number,
    required: true
  },
  quantiteStock: {
    type: Number,
    required: true,
    min: 0
  },
  typeProduit: {
    type: String,
    required: true
  },
  imageURL: {
    type: String
  },
  dateAjout: {
    type: Date,
    default: Date.now
  },
  statutProduit: {
    type: String,
    enum: ['disponible', 'en rupture', 'archivé'],
    default: 'disponible'
  },
  fournisseurId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Fournisseur', // nom du modèle Fournisseur
    required: true
  }
}, { timestamps: true }); 

const Produit = mongoose.model('Produit', produitSchema);

module.exports = Produit;
