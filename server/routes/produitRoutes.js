const express = require('express');
const router = express.Router();
const produitController = require('../controllers/produitController');

// Create
router.post('/', produitController.createProduit);

// Read all
router.get('/', produitController.getAllProduits);

// Read one by id
router.get('/:id', produitController.getProduitById);

// Update by id (partial update)
router.patch('/:id', produitController.updateProduit);

// Delete by id
router.delete('/:id', produitController.deleteProduit);

module.exports = router;
