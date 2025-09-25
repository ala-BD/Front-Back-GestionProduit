const Produit = require('../models/Produit');

// Create new product
exports.createProduit = async (req, res) => {
  try {
    const {
      nom,
      description,
      prix,
      quantiteStock,
      typeProduit,
      imageURL,
      dateAjout,
      statutProduit,
      fournisseurId // added
    } = req.body;

    // Basic validation
    if (!nom || !description || prix == null || quantiteStock == null || !typeProduit || !fournisseurId) {
      return res.status(400).json({ message: 'nom, description, prix, quantiteStock, typeProduit et fournisseurId sont requis' });
    }

    const produit = new Produit({
      nom,
      description,
      prix,
      quantiteStock,
      typeProduit,
      imageURL,
      dateAjout: dateAjout || Date.now(),
      statutProduit,
      fournisseurId // added
    });

    const newProduit = await produit.save();
    res.status(201).json(newProduit);

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Get all products (populate fournisseur)
exports.getAllProduits = async (req, res) => {
  try {
    const produits = await Produit.find().populate('fournisseurId'); // populate
    res.json(produits);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get product by ID (populate fournisseur)
exports.getProduitById = async (req, res) => {
  try {
    const produit = await Produit.findById(req.params.id).populate('fournisseurId'); // populate
    if (!produit) {
      return res.status(404).json({ message: 'Produit non trouvé' });
    }
    res.json(produit);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get products by fournisseurId
exports.getProduitsByFournisseur = async (req, res) => {
  try {
    const { fournisseurId } = req.params;

    // Vérifier si fournisseurId est fourni
    if (!fournisseurId) {
      return res.status(400).json({ message: 'fournisseurId est requis' });
    }

    // Récupérer tous les produits du fournisseur
    const produits = await Produit.find({ fournisseurId }).populate('fournisseurId');

    if (produits.length === 0) {
      return res.status(404).json({ message: 'Aucun produit trouvé pour ce fournisseur' });
    }

    res.json(produits);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// Update product by ID (PATCH)
exports.updateProduit = async (req, res) => {
  try {
    const updateData = req.body;

    const produit = await Produit.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true }).populate('fournisseurId');
    if (!produit) {
      return res.status(404).json({ message: 'Produit non trouvé' });
    }
    res.json(produit);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete product by ID
exports.deleteProduit = async (req, res) => {
  try {
    const produit = await Produit.findByIdAndDelete(req.params.id);
    if (!produit) {
      return res.status(404).json({ message: 'Produit non trouvé' });
    }
    res.json({ message: 'Produit supprimé' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
