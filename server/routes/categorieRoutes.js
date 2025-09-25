const express = require('express');
const router = express.Router();
const categorieController = require('../controllers/categorieController');

// Routes for categories
router.post('/', categorieController.createCategory);
router.get('/', categorieController.getAllCategories);
router.get('/:id', categorieController.getCategoryById);
router.patch('/:id', categorieController.updateCategory);
router.delete('/:id', categorieController.deleteCategory);

module.exports = router;
