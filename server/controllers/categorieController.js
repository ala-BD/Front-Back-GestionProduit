const Categorie = require('../models/categorie');

// Get all categories
exports.getAllCategories = async (req, res) => {
  try {
    const categories = await Categorie.find();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get category by ID
exports.getCategoryById = async (req, res) => {
  try {
    const category = await Categorie.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: 'Categorie not found' });
    }
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create new category
exports.createCategory = async (req, res) => {
  const { nomCategorie, descriptionCategorie, typeCategorie, imageCategorie } = req.body;

  if (!nomCategorie) {
    return res.status(400).json({ message: 'nomCategorie is required' });
  }

  const category = new Categorie({
    nomCategorie,
    descriptionCategorie,
    typeCategorie,
    imageCategorie
  });

  try {
    const newCategory = await category.save();
    res.status(201).json(newCategory);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update category by ID
exports.updateCategory = async (req, res) => {
  try {
    const updateData = req.body;
    const updatedCategory = await Categorie.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );
    if (!updatedCategory) {
      return res.status(404).json({ message: 'Categorie not found' });
    }
    res.json(updatedCategory);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete category by ID
exports.deleteCategory = async (req, res) => {
  try {
    const deleted = await Categorie.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Categorie not found' });
    }
    res.json({ message: 'Categorie deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
