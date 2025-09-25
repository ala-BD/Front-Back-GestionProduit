const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

const Client = require("../models/client");
const Fournisseur = require("../models/Fournisseur");
const Admin = require("../models/Admin");

const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";

// Middleware pour parser JSON
router.use(express.json());

router.post("/", async (req, res) => {
  const { email, mdp } = req.body;

  if (!email || !mdp)
    return res.status(400).json({ message: "Email et mot de passe requis" });

  try {
    let user = await Client.findOne({ email });
    let role = "client";

    if (!user) {
      user = await Fournisseur.findOne({ email });
      role = "fournisseur";
    }

    if (!user) {
      user = await Admin.findOne({ email });
      role = "admin";
    }

    if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });

    // Vérification du mot de passe en clair
    if (user.mdp !== mdp) return res.status(400).json({ message: "Mot de passe incorrect" });

    // Génération d'un seul token nommé authtoken
    const authtoken = jwt.sign(
      { id: user._id, role }, 
      JWT_SECRET, 
      { expiresIn: "1h" }
    );

    res.json({ authtoken, role });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

module.exports = router;
