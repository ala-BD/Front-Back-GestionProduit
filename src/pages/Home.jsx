import React, { useEffect, useState } from 'react';
import { Link, useLocation } from "react-router-dom";
import { 
  Search, 
  Filter, 
  Eye, 
  Star, 
  ShoppingCart, 
  Heart, 
  X, 
  Sparkles, 
  TrendingUp, 
  Zap,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  CreditCard,
  Truck,
  Shield,
  ArrowRight
} from 'lucide-react';

// Composant Navbar
function Navbar() {
  const location = useLocation();
  const navItems = [
    { path: "/", label: "Home" },
    { path: "/AboutUs", label: "About Us" },
    { path: "/register", label: "Register" },
    { path: "/login", label: "Login" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/10 backdrop-blur-md border-b border-white/20">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
        >
          Boutique
        </Link>

        {/* Menu */}
        <div className="flex gap-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`relative font-semibold transition-colors ${
                location.pathname === item.path
                  ? "text-purple-600"
                  : "text-gray-700 hover:text-purple-500"
              }`}
            >
              {item.label}
              {location.pathname === item.path && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

// Composant Footer
function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white pt-20 pb-10 mt-20">
      <div className="container mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="text-3xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Boutique
            </Link>
            <p className="text-gray-300 leading-relaxed max-w-xs">
              Votre destination premium pour des produits exceptionnels. Nous nous engageons à offrir la meilleure expérience d'achat en ligne.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-purple-700 hover:bg-purple-600 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-purple-700 hover:bg-purple-600 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-purple-700 hover:bg-purple-600 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-purple-700 hover:bg-purple-600 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">Liens Rapides</h3>
            <ul className="space-y-3">
              {['À propos de nous', 'Nos services', 'Témoignages', 'Contact'].map((item, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 flex items-center gap-2 group">
                    <ArrowRight className="w-4 h-4 text-purple-400 group-hover:translate-x-1 transition-transform" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-xl font-bold mb-6 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">Catégories</h3>
            <ul className="space-y-3">
              {['Électronique', 'Mode', 'Maison', 'Beauté', 'Sport', 'Jouets'].map((item, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors duration-300 flex items-center gap-2 group">
                    <ArrowRight className="w-4 h-4 text-purple-400 group-hover:translate-x-1 transition-transform" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">Contactez-nous</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                <p className="text-gray-300">123 Rue du Commerce, 75000 Paris, France</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-purple-400" />
                <p className="text-gray-300">+33 1 23 45 67 89</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-purple-400" />
                <p className="text-gray-300">contact@boutique.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 flex items-center gap-4">
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-3 rounded-xl">
              <Truck className="w-8 h-8 text-white" />
            </div>
            <div>
              <h4 className="font-bold text-white mb-1">Livraison Rapide</h4>
              <p className="text-gray-300 text-sm">Expédition sous 24h</p>
            </div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 flex items-center gap-4">
            <div className="bg-gradient-to-br from-green-600 to-emerald-600 p-3 rounded-xl">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <div>
              <h4 className="font-bold text-white mb-1">Paiement Sécurisé</h4>
              <p className="text-gray-300 text-sm">Transactions cryptées</p>
            </div>
          </div>
          
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 flex items-center gap-4">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-3 rounded-xl">
              <CreditCard className="w-8 h-8 text-white" />
            </div>
            <div>
              <h4 className="font-bold text-white mb-1">Garantie Satisfait</h4>
              <p className="text-gray-300 text-sm">30 jours pour changer d'avis</p>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-3xl p-8 mb-12 border border-white/10 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-2 text-white">Abonnez-vous à notre newsletter</h3>
              <p className="text-gray-300">Recevez les dernières nouveautés et offres exclusives</p>
            </div>
            <div className="flex-1 w-full">
              <div className="flex gap-3">
                <input 
                  type="email" 
                  placeholder="Votre email" 
                  className="flex-1 bg-white/10 border border-white/20 rounded-2xl px-6 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-6 py-3 rounded-2xl transition-all duration-300 transform hover:scale-105">
                  S'abonner
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2023 Boutique. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Mentions légales</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Politique de confidentialité</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors text-sm">Conditions d'utilisation</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Composant Home
export default function Home() {
  const [produits, setProduits] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filteredProduits, setFilteredProduits] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [favorites, setFavorites] = useState(new Set());

  // Récupération des données
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch products
        const produitsResponse = await fetch("http://localhost:5000/api/produits");
        if (!produitsResponse.ok) throw new Error("Erreur lors de la récupération des produits");
        const produitsData = await produitsResponse.json();
        setProduits(produitsData);
        setFilteredProduits(produitsData);

        // Fetch categories
        const categoriesResponse = await fetch("http://localhost:5000/api/categories");
        if (!categoriesResponse.ok) throw new Error("Erreur lors de la récupération des catégories");
        const categoriesData = await categoriesResponse.json();
        setCategories(categoriesData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    let filtered = produits;

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(produit => 
        produit.categorieId === selectedCategory
      );
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(produit =>
        produit.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        produit.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProduits(filtered);
  }, [selectedCategory, searchTerm, produits]);

  const openProductModal = (produit) => {
    setSelectedProduct(produit);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
  };

  const toggleFavorite = (productId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="relative">
          <div className="w-20 h-20 border-4 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute inset-0 w-20 h-20 border-4 border-pink-400 border-b-transparent rounded-full animate-spin" style={{animationDirection: 'reverse', animationDuration: '0.8s'}}></div>
          <Sparkles className="absolute inset-0 m-auto w-8 h-8 text-white animate-pulse" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-900 to-pink-900 flex items-center justify-center">
        <div className="text-center text-white p-8 rounded-2xl backdrop-blur-sm bg-white/10 border border-white/20">
          <h2 className="text-3xl font-bold mb-4">Oops! Une erreur s'est produite</h2>
          <p className="text-xl opacity-80">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Navbar */}
      <Navbar />
      
      {/* Hero Section - Modern Glassmorphism */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 min-h-[60vh] pt-16">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white rounded-full mix-blend-overlay animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-300 rounded-full mix-blend-overlay animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-40 left-40 w-80 h-80 bg-pink-300 rounded-full mix-blend-overlay animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        {/* Glassmorphism overlay */}
        <div className="absolute inset-0 backdrop-blur-[1px] bg-gradient-to-r from-black/10 to-transparent"></div>

        <div className="relative container mx-auto px-6 py-24 text-center text-white">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 border border-white/30 mb-8">
              <Sparkles className="w-5 h-5 text-yellow-300 animate-pulse" />
              <span className="text-sm font-medium">Nouvelle collection disponible</span>
              <TrendingUp className="w-5 h-5 text-green-300" />
            </div>

            <h1 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent animate-pulse">
              Boutique Premium
            </h1>
            
            <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-white/90 leading-relaxed">
              Découvrez notre collection exceptionnelle de produits sélectionnés avec soin
            </p>

            {/* Modern Search Bar */}
            <div className="max-w-2xl mx-auto relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl blur-lg opacity-60 group-hover:opacity-80 transition-opacity"></div>
              <div className="relative bg-white/95 backdrop-blur-sm rounded-2xl p-1 border border-white/20">
                <div className="flex items-center">
                  <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6 z-10" />
                  <input
                    type="text"
                    placeholder="Que cherchez-vous aujourd'hui ?"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-16 pr-6 py-4 bg-transparent text-gray-800 text-lg placeholder-gray-500 focus:outline-none rounded-2xl"
                  />
                  <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-xl">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-auto">
            <path fill="#f8fafc" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </div>

      {/* Filters Section - Modern Card Design */}
      <div className="container mx-auto px-6 py-8 -mt-8 relative z-10">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/50 p-8 mb-12">
          <div className="flex items-center mb-6">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-2xl mr-4">
              <Filter className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              Filtres intelligents
            </h3>
          </div>
          
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setSelectedCategory('')}
              className={`group relative px-6 py-3 rounded-2xl font-medium transition-all duration-300 transform hover:scale-105 ${
                selectedCategory === '' 
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/30' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
              }`}
            >
              <span className="relative z-10">Toutes les catégories</span>
              {selectedCategory === '' && (
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-30"></div>
              )}
            </button>
            
            {categories.map((categorie) => (
              <button
                key={categorie._id}
                onClick={() => setSelectedCategory(categorie._id)}
                className={`group relative px-6 py-3 rounded-2xl font-medium transition-all duration-300 transform hover:scale-105 ${
                  selectedCategory === categorie._id 
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/30' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
                }`}
              >
                <span className="relative z-10">{categorie.nomCategorie}</span>
                {selectedCategory === categorie._id && (
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-30"></div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Products Header */}
        <div className="mb-8 text-center">
          <h2 className="text-4xl font-black mb-3 bg-gradient-to-r from-gray-800 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Nos Produits Exclusifs
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent w-24"></div>
            <span className="px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full text-purple-700 font-semibold">
              {filteredProduits.length} produit{filteredProduits.length !== 1 ? 's' : ''} trouvé{filteredProduits.length !== 1 ? 's' : ''}
            </span>
            <div className="h-px bg-gradient-to-r from-transparent via-pink-500 to-transparent w-24"></div>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProduits.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-32 h-32 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-16 h-16 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-600 mb-3">Aucun produit trouvé</h3>
            <p className="text-gray-500 text-lg">Essayez de modifier vos filtres ou votre recherche</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProduits.map((produit) => (
              <div 
                key={produit._id} 
                className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-purple-200 transform hover:-translate-y-2"
              >
                {/* Image Container */}
                <div className="relative overflow-hidden rounded-t-3xl">
                  {produit.imageURL ? (
                    <img 
                      src={produit.imageURL} 
                      alt={produit.nom} 
                      className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                  ) : (
                    <div className="w-full h-56 bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                      <span className="text-6xl">📦</span>
                    </div>
                  )}
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Favorite Button */}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(produit._id);
                    }}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full backdrop-blur-sm bg-white/80 border border-white/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
                  >
                    <Heart className={`w-5 h-5 ${favorites.has(produit._id) ? 'text-red-500 fill-red-500' : 'text-gray-600'}`} />
                  </button>
                  
                  {/* Stock Badge */}
                  {produit.quantiteStock < 10 && (
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      Stock faible
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-1 group-hover:text-purple-600 transition-colors">
                    {produit.nom}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
                    {produit.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400 mr-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <span className="text-gray-500 text-sm">(4.5)</span>
                  </div>

                  {/* Price and Stock */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-2xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                      {produit.prix} TND
                    </span>
                    <div className="text-right">
                      <span className="text-xs text-gray-500 block">Stock</span>
                      <span className="text-sm font-semibold text-gray-700">{produit.quantiteStock}</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => openProductModal(produit)}
                      className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-3 px-4 rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transform hover:scale-105"
                    >
                      <Eye className="w-4 h-4" />
                      Détails
                    </button>
                    
                    <button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold py-3 px-4 rounded-2xl transition-all duration-300 shadow-lg shadow-green-500/30 hover:shadow-green-500/50 transform hover:scale-105">
                      <ShoppingCart className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Product Detail Modal - Enhanced Design */}
      {showModal && selectedProduct && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100">
            <div className="p-8">
              {/* Header */}
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-4xl font-black text-gray-800 mb-2">
                    {selectedProduct.nom}
                  </h2>
                  <div className="flex items-center gap-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-current" />
                      ))}
                    </div>
                    <span className="text-gray-500">(4.5 avis)</span>
                  </div>
                </div>
                <button
                  onClick={closeModal}
                  className="w-12 h-12 rounded-2xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-all duration-300 hover:scale-110"
                >
                  <X className="w-6 h-6 text-gray-600" />
                </button>
              </div>

              <div className="grid lg:grid-cols-2 gap-12">
                {/* Image */}
                <div className="space-y-4">
                  <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-purple-50 to-pink-50">
                    {selectedProduct.imageURL ? (
                      <img 
                        src={selectedProduct.imageURL} 
                        alt={selectedProduct.nom} 
                        className="w-full h-96 object-cover" 
                      />
                    ) : (
                      <div className="w-full h-96 flex items-center justify-center">
                        <span className="text-8xl">📦</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Product Info */}
                <div className="space-y-8">
                  {/* Price */}
                  <div>
                    <span className="text-5xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                      {selectedProduct.prix} TND
                    </span>
                  </div>

                  {/* Description */}
                  <div>
                    <h3 className="text-xl font-bold mb-3 text-gray-800">Description</h3>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      {selectedProduct.description}
                    </p>
                  </div>

                  {/* Product Details */}
                  <div className="grid grid-cols-2 gap-6">
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl">
                      <span className="font-bold text-gray-700 block mb-2">Stock disponible</span>
                      <p className="text-2xl font-black text-gray-800">{selectedProduct.quantiteStock}</p>
                      <p className="text-sm text-gray-500">unités</p>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl">
                      <span className="font-bold text-gray-700 block mb-2">Fournisseur</span>
                      <p className="text-lg font-semibold text-gray-800">{selectedProduct.fournisseurId?.nom || "Non spécifié"}</p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 pt-4">
                    <button className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transform hover:scale-105">
                      <ShoppingCart className="w-6 h-6" />
                      Ajouter au panier
                    </button>
                    <button 
                      onClick={() => toggleFavorite(selectedProduct._id)}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105"
                    >
                      <Heart className={`w-6 h-6 ${favorites.has(selectedProduct._id) ? 'text-red-500 fill-red-500' : ''}`} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}