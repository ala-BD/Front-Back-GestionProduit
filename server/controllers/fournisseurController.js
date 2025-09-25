const Fournisseur = require('../models/Fournisseur');

// Créer un nouveau fournisseur
exports.createFournisseur = async (req, res) => {
  try {
    const fournisseur = new Fournisseur(req.body);
    const savedFournisseur = await fournisseur.save();
    res.status(201).json(savedFournisseur);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Obtenir tous les fournisseurs
exports.getAllFournisseurs = async (req, res) => {
  try {
    const fournisseurs = await Fournisseur.find();
    res.json(fournisseurs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Obtenir un fournisseur par ID
exports.getFournisseurById = async (req, res) => {
  try {
    const fournisseur = await Fournisseur.findById(req.params.id);
    if (!fournisseur) return res.status(404).json({ message: 'Fournisseur non trouvé' });
    res.json(fournisseur);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Mettre à jour un fournisseur par ID
exports.updateFournisseur = async (req, res) => {
  try {
    const updatedFournisseur = await Fournisseur.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedFournisseur) return res.status(404).json({ message: 'Fournisseur non trouvé' });
    res.json(updatedFournisseur);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Supprimer un fournisseur par ID
exports.deleteFournisseur = async (req, res) => {
  try {
    const deletedFournisseur = await Fournisseur.findByIdAndDelete(req.params.id);
    if (!deletedFournisseur) return res.status(404).json({ message: 'Fournisseur non trouvé' });
    res.json({ message: 'Fournisseur supprimé' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
