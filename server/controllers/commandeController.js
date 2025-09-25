const Commande = require("../models/Command");

// Create a new command
exports.createCommande = async (req, res) => {
  const { clientId, fournisseurId, produitId, quantity, prix, adress } = req.body;
  
  if (!clientId || !fournisseurId || !produitId || !quantity || !prix || !adress) {
    return res.status(400).json({ message: "Tous les champs sont requis" });
  }

  try {
    const newCommande = new Commande({
      clientId,
      fournisseurId,
      produitId,
      quantity,
      prix,
      adress
    });

    await newCommande.save();
    res.status(201).json(newCommande);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// Get all commands
exports.getAllCommandes = async (req, res) => {
  try {
    const commandes = await Commande.find()
      .populate("clientId", "nom")
      .populate("fournisseurId", "nom")
      .populate("produitId", "nom prix");
    res.json(commandes);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// Get commands by clientId
exports.getCommandesByClient = async (req, res) => {
  const { clientId } = req.params;
  try {
    const commandes = await Commande.find({ clientId })
      .populate("produitId", "nom prix")
      .populate("fournisseurId", "nom");
    res.json(commandes);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// Get commands by fournisseurId
exports.getCommandesByFournisseur = async (req, res) => {
  const { fournisseurId } = req.params;
  try {
    const commandes = await Commande.find({ fournisseurId })
      .populate("produitId", "nom prix")
      .populate("clientId", "nom");
    res.json(commandes);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// Update a command (PATCH)
exports.updateCommande = async (req, res) => {
  const { id } = req.params;
  try {
    const updatedCommande = await Commande.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updatedCommande) return res.status(404).json({ message: "Commande non trouvée" });
    res.json(updatedCommande);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// Delete a command
exports.deleteCommande = async (req, res) => {
  const { id } = req.params;
  try {
    const deletedCommande = await Commande.findByIdAndDelete(id);
    if (!deletedCommande) return res.status(404).json({ message: "Commande non trouvée" });
    res.json({ message: "Commande supprimée avec succès" });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
};
