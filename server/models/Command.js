const mongoose = require("mongoose");

const commandeSchema = new mongoose.Schema({
  clientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Client",
    required: true
  },
  fournisseurId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Fournisseur",
    required: true
  },
  produitId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Produit",
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  prix: {
    type: Number,
    required: true,
    min: 0
  },
  date: {
    type: Date,
    default: Date.now
  },
  livraison: {
    type: String,
    enum: ["en attente", "en cours", "livré", "annulé"],
    default: "en attente"
  },
  adress: {
    type: String,
    required: true
  }
}, { timestamps: true });

const Commande = mongoose.model("Commande", commandeSchema);

module.exports = Commande;
