const mongoose = require('mongoose');

const categorieSchema = new mongoose.Schema({
  nomCategorie: {
    type: String,
    required: true
  },
  descriptionCategorie: {
    type: String,
    required: false
  },
  typeCategorie: {
    type: String,
    required: false
  },
  imageCategorie: {
    type: String,
    required: false
  }
}, { timestamps: true });

const Categorie = mongoose.model('Categorie', categorieSchema);

module.exports = Categorie;
