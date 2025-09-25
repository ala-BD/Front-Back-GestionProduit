const Client = require('../models/client');

// Get all clients
exports.getAllClients = async (req, res) => {
  try {
    const clients = await Client.find();
    res.json(clients);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get client by ID
exports.getClientById = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return res.status(404).json({ message: 'Client not found' });
    res.json(client);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create new client
exports.createClient = async (req, res) => {
  const { nom, prenom, email, mdp, adresse, statut } = req.body;

  // Basic validation example
  if (!nom || !prenom || !email || !mdp) {
    return res.status(400).json({ message: 'nom, prenom, email and mdp are required' });
  }

  // Validate statut if provided
  const validStatus = ['actif', 'inactif', 'bloqué'];
  if (statut && !validStatus.includes(statut)) {
    return res.status(400).json({ message: `Invalid statut. Must be one of ${validStatus.join(', ')}` });
  }

  const client = new Client({
    nom,
    prenom,
    email,
    mdp,
    adresse,
    statut
  });

  try {
    const newClient = await client.save();
    res.status(201).json(newClient);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update client by ID (PATCH)
exports.updateClient = async (req, res) => {
  try {
    const updateData = req.body;

    // Optional: Validate statut if updating
    if (updateData.statut) {
      const validStatus = ['actif', 'inactif', 'bloqué'];
      if (!validStatus.includes(updateData.statut)) {
        return res.status(400).json({ message: `Invalid statut. Must be one of ${validStatus.join(', ')}` });
      }
    }

    const updatedClient = await Client.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedClient) return res.status(404).json({ message: 'Client not found' });

    res.json(updatedClient);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete client by ID
exports.deleteClient = async (req, res) => {
  try {
    const deleted = await Client.deleteOne({ _id: req.params.id });
    if (deleted.deletedCount === 0) return res.status(404).json({ message: 'Client not found' });

    res.json({ message: 'Client deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
