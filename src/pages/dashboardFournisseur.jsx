import React, { useState } from 'react';
import { 
  Package, 
  ShoppingCart, 
  TrendingUp, 
  Eye, 
  Edit3, 
  Trash2, 
  Plus, 
  Search, 
  Filter, 
  Download, 
  BarChart3, 
  Users, 
  Star, 
  AlertTriangle,
  CheckCircle,
  X,
  Home,
  Settings,
  LogOut,
  Bell,
  Menu,
  DollarSign,
  Calendar,
  Activity
} from 'lucide-react';

export default function FournisseurDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Données statiques
  const fournisseurInfo = {
    nom: "TechStore Solutions",
    email: "contact@techstore.com",
    telephone: "+216 71 123 456",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  };

  const stats = [
    { title: "Produits Total", value: "156", icon: Package, color: "from-blue-600 to-blue-700", change: "+12%" },
    { title: "Commandes", value: "89", icon: ShoppingCart, color: "from-green-600 to-green-700", change: "+8%" },
    { title: "Revenus", value: "45,280 TND", icon: DollarSign, color: "from-purple-600 to-purple-700", change: "+15%" },
    { title: "Évaluations", value: "4.8/5", icon: Star, color: "from-yellow-500 to-yellow-600", change: "Excellent" }
  ];

  const products = [
    { id: 1, nom: "MacBook Pro M3", prix: 3200, stock: 15, status: "active", image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=100&h=100&fit=crop", ventes: 24 },
    { id: 2, nom: "iPhone 15 Pro", prix: 1800, stock: 8, status: "low-stock", image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=100&h=100&fit=crop", ventes: 45 },
    { id: 3, nom: "iPad Air", prix: 950, stock: 32, status: "active", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=100&h=100&fit=crop", ventes: 18 },
    { id: 4, nom: "AirPods Pro", prix: 380, stock: 2, status: "critical", image: "https://images.unsplash.com/photo-1588423771073-b8903fbb85b5?w=100&h=100&fit=crop", ventes: 67 },
    { id: 5, nom: "Apple Watch", prix: 650, stock: 25, status: "active", image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=100&h=100&fit=crop", ventes: 31 }
  ];

  const recentOrders = [
    { id: "#12345", client: "Ahmed Ben Ali", produit: "MacBook Pro M3", quantite: 1, total: "3200 TND", status: "completed", date: "2024-01-15" },
    { id: "#12346", client: "Fatma Trabelsi", produit: "iPhone 15 Pro", quantite: 2, total: "3600 TND", status: "processing", date: "2024-01-14" },
    { id: "#12347", client: "Mohamed Gharbi", produit: "iPad Air", quantite: 1, total: "950 TND", status: "shipped", date: "2024-01-13" },
    { id: "#12348", client: "Leila Mansouri", produit: "AirPods Pro", quantite: 3, total: "1140 TND", status: "pending", date: "2024-01-12" }
  ];

  const menuItems = [
    { id: 'overview', label: 'Tableau de bord', icon: BarChart3 },
    { id: 'products', label: 'Mes Produits', icon: Package },
    { id: 'orders', label: 'Commandes', icon: ShoppingCart },
    { id: 'analytics', label: 'Statistiques', icon: TrendingUp },
    { id: 'settings', label: 'Paramètres', icon: Settings }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'low-stock': return 'bg-yellow-100 text-yellow-800';
      case 'critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getOrderStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'shipped': return 'bg-purple-100 text-purple-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const openProductModal = (product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white/95 backdrop-blur-xl border-r border-gray-200 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
          <h2 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Dashboard
          </h2>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Info */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <img 
              src={fournisseurInfo.avatar} 
              alt={fournisseurInfo.nom}
              className="w-12 h-12 rounded-full object-cover border-2 border-purple-200"
            />
            <div>
              <h3 className="font-semibold text-gray-800">{fournisseurInfo.nom}</h3>
              <p className="text-sm text-gray-600">Fournisseur</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-6">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center px-6 py-3 text-left transition-colors ${
                activeTab === item.id
                  ? 'bg-gradient-to-r from-purple-50 to-pink-50 text-purple-700 border-r-2 border-purple-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <item.icon className="w-5 h-5 mr-3" />
              {item.label}
            </button>
          ))}
        </nav>

        {/* Bottom Actions */}
        <div className="absolute bottom-0 w-full p-6 border-t border-gray-200">
          <button className="w-full flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors mb-2">
            <Home className="w-5 h-5 mr-3" />
            Boutique
          </button>
          <button className="w-full flex items-center px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
            <LogOut className="w-5 h-5 mr-3" />
            Déconnexion
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:pl-64">
        {/* Top Bar */}
        <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors mr-3"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">
                  {activeTab === 'overview' && 'Tableau de bord'}
                  {activeTab === 'products' && 'Mes Produits'}
                  {activeTab === 'orders' && 'Commandes'}
                  {activeTab === 'analytics' && 'Statistiques'}
                  {activeTab === 'settings' && 'Paramètres'}
                </h1>
                <p className="text-gray-600">Bienvenue, {fournisseurInfo.nom}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-gray-600 hover:text-gray-800 transition-colors">
                <Bell className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-800">{new Date().toLocaleDateString('fr-FR')}</p>
                <p className="text-xs text-gray-600">{new Date().toLocaleTimeString('fr-FR')}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="p-6">
          {activeTab === 'overview' && (
            <>
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                        <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                        <p className="text-sm text-green-600 mt-1">{stat.change}</p>
                      </div>
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color}`}>
                        <stat.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <Activity className="w-5 h-5 mr-2 text-purple-600" />
                    Ventes de la semaine
                  </h3>
                  <div className="h-64 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="w-16 h-16 text-purple-400 mx-auto mb-4" />
                      <p className="text-gray-600">Graphique des ventes</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <Package className="w-5 h-5 mr-2 text-blue-600" />
                    Produits populaires
                  </h3>
                  <div className="space-y-3">
                    {products.slice(0, 4).map((product) => (
                      <div key={product.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                        <div className="flex items-center">
                          <img src={product.image} alt={product.nom} className="w-10 h-10 rounded-lg object-cover mr-3" />
                          <div>
                            <p className="font-medium text-gray-800">{product.nom}</p>
                            <p className="text-sm text-gray-600">{product.ventes} ventes</p>
                          </div>
                        </div>
                        <span className="text-purple-600 font-semibold">{product.prix} TND</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent Orders */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100">
                <div className="p-6 border-b border-gray-200">
                  <h3 className="text-lg font-semibold flex items-center">
                    <ShoppingCart className="w-5 h-5 mr-2 text-green-600" />
                    Commandes récentes
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Commande</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Produit</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {recentOrders.map((order) => (
                        <tr key={order.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.id}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.client}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{order.produit}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{order.total}</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getOrderStatusColor(order.status)}`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {activeTab === 'products' && (
            <div className="space-y-6">
              {/* Actions Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800">Gestion des Produits</h2>
                  <p className="text-gray-600">Gérez votre catalogue de produits</p>
                </div>
                <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-6 py-3 rounded-2xl transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-105">
                  <Plus className="w-5 h-5" />
                  Nouveau Produit
                </button>
              </div>

              {/* Search and Filter */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Rechercher un produit..."
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  <button className="flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-2xl hover:bg-gray-50 transition-colors">
                    <Filter className="w-5 h-5" />
                    Filtres
                  </button>
                </div>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <div key={product.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group">
                    <div className="relative">
                      <img src={product.image} alt={product.nom} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                      <div className="absolute top-4 right-4">
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(product.status)}`}>
                          {product.status === 'active' && 'Actif'}
                          {product.status === 'low-stock' && 'Stock faible'}
                          {product.status === 'critical' && 'Critique'}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">{product.nom}</h3>
                      <div className="space-y-2 mb-4">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Prix:</span>
                          <span className="font-semibold text-purple-600">{product.prix} TND</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Stock:</span>
                          <span className={`font-semibold ${product.stock < 5 ? 'text-red-600' : 'text-green-600'}`}>
                            {product.stock} unités
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Ventes:</span>
                          <span className="font-semibold text-blue-600">{product.ventes}</span>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <button 
                          onClick={() => openProductModal(product)}
                          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-xl transition-colors flex items-center justify-center gap-2"
                        >
                          <Eye className="w-4 h-4" />
                          Voir
                        </button>
                        <button className="flex-1 bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-xl transition-colors flex items-center justify-center gap-2">
                          <Edit3 className="w-4 h-4" />
                          Modifier
                        </button>
                        <button className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-xl transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(activeTab === 'orders' || activeTab === 'analytics' || activeTab === 'settings') && (
            <div className="bg-white rounded-2xl p-12 shadow-lg border border-gray-100 text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
                {activeTab === 'orders' && <ShoppingCart className="w-12 h-12 text-purple-600" />}
                {activeTab === 'analytics' && <BarChart3 className="w-12 h-12 text-purple-600" />}
                {activeTab === 'settings' && <Settings className="w-12 h-12 text-purple-600" />}
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                {activeTab === 'orders' && 'Gestion des Commandes'}
                {activeTab === 'analytics' && 'Statistiques Avancées'}
                {activeTab === 'settings' && 'Paramètres du Compte'}
              </h3>
              <p className="text-gray-600 mb-6">
                Cette section sera développée prochainement avec toutes les fonctionnalités nécessaires.
              </p>
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-8 py-3 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                En développement
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Product Modal */}
      {showModal && selectedProduct && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-3xl font-bold text-gray-800">{selectedProduct.nom}</h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.nom}
                    className="w-full h-64 object-cover rounded-2xl"
                  />
                </div>
                
                <div className="space-y-4">
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl">
                    <h3 className="font-semibold text-gray-800 mb-4">Informations du produit</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Prix:</span>
                        <span className="font-semibold text-purple-600">{selectedProduct.prix} TND</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Stock:</span>
                        <span className={`font-semibold ${selectedProduct.stock < 5 ? 'text-red-600' : 'text-green-600'}`}>
                          {selectedProduct.stock} unités
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Ventes totales:</span>
                        <span className="font-semibold text-blue-600">{selectedProduct.ventes}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedProduct.status)}`}>
                          {selectedProduct.status === 'active' && 'Actif'}
                          {selectedProduct.status === 'low-stock' && 'Stock faible'}
                          {selectedProduct.status === 'critical' && 'Critique'}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <button className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold py-3 px-6 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl">
                      Modifier
                    </button>
                    <button className="flex-1 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-semibold py-3 px-6 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl">
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}