const express = require("express");
const router = express.Router();
const commandeController = require("../controllers/commandeController");

// POST create command
router.post("/", commandeController.createCommande);

// GET all commands
router.get("/", commandeController.getAllCommandes);

// GET commands by client
router.get("/client/:clientId", commandeController.getCommandesByClient);

// GET commands by fournisseur
router.get("/fournisseur/:fournisseurId", commandeController.getCommandesByFournisseur);

// PATCH update a command
router.patch("/:id", commandeController.updateCommande);

// DELETE a command
router.delete("/:id", commandeController.deleteCommande);

module.exports = router;
