// server.js
const express = require('express');
const cors = require('cors'); // ✅ 1. Import cors
const connectToDB = require('./config/db');

const app = express();
const PORT = 5000;

// ✅ 2. Use CORS middleware before routes
app.use(cors({
  origin: 'http://localhost:3000', // Restrict to React app
  credentials: true // if you're using cookies or sessions
}));

// Middleware to parse JSON bodies
app.use(express.json());

// Import route modules
const clientRoutes = require('./routes/clientRoutes');
const fournisseurRoutes = require('./routes/fournisseurRoutes');
const adminRoutes = require('./routes/adminRoutes');
const produitRoutes = require('./routes/produitRoutes');
const categorieRoutes = require('./routes/categorieRoutes');
const commandeRoutes = require('./routes/commandeRoutes');
const loginRoutes = require('./routes/login');

// ✅ Mount routes
app.use('/api/clients', clientRoutes);
app.use('/api/fournisseurs', fournisseurRoutes);
app.use('/api/admins', adminRoutes);
app.use('/api/produits', produitRoutes);
app.use('/api/categories', categorieRoutes);
app.use('/api/commandes', commandeRoutes);
app.use('/api/login', loginRoutes);


// Root endpoint just to confirm server is up
app.get('/', (req, res) => {
  res.send('Server is running and connected to MongoDB.');
});

// ✅ Start the server only after connecting to DB
async function startServer() {
  try {
    await connectToDB();
    app.listen(PORT, () => {
      console.log(`🚀 Server is listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('❌ Failed to start server:', err);
  }
}

startServer();
