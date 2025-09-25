import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Edit3,
  Trash2,
  Package,
  Search,
  Plus,
  AlertCircle,
  CheckCircle,
  XCircle,
  Loader,
  Tag,
  BarChart3,
  FileText,
  Box
} from "lucide-react";

export default function ListeProduit() {
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteLoading, setDeleteLoading] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchProduits();
  }, []);

  const fetchProduits = () => {
    setLoading(true);
    fetch("http://localhost:5000/api/produits")
      .then((res) => {
        if (!res.ok) throw new Error("Erreur lors du chargement des produits");
        return res.json();
      })
      .then((data) => {
        setProduits(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce produit ?")) return;

    setDeleteLoading(id);
    try {
      const res = await fetch(`http://localhost:5000/api/produits/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "Erreur lors de la suppression");
      }

      // Refresh list
      setProduits((prev) => prev.filter((p) => p._id !== id));
      setSuccessMessage("Produit supprimé avec succès");
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err) {
      setError(err.message);
      setTimeout(() => setError(""), 3000);
    } finally {
      setDeleteLoading(null);
    }
  };

  const handleEdit = (id) => {
    navigate(`/editproduit/${id}`);
  };

  const handleAdd = () => {
    navigate("/addproduit");
  };

  // Filtrer les produits selon le terme de recherche
  const filteredProduits = produits.filter(produit => 
    produit.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    produit.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    produit.typeProduit.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusIcon = (status) => {
    switch (status) {
      case "disponible":
        return <CheckCircle className="w-4 h-4 mr-1" />;
      case "en rupture":
        return <XCircle className="w-4 h-4 mr-1" />;
      case "indisponible":
        return <AlertCircle className="w-4 h-4 mr-1" />;
      default:
        return <AlertCircle className="w-4 h-4 mr-1" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "disponible":
        return "text-green-600 bg-green-50 border-green-200";
      case "en rupture":
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "indisponible":
        return "text-red-600 bg-red-50 border-red-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const getQuantityColor = (quantity) => {
    if (quantity > 20) return "text-green-600";
    if (quantity > 5) return "text-yellow-600";
    return "text-red-600";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 text-orange-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Chargement des produits...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between">
          <div className="flex items-center mb-4 sm:mb-0">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-orange-600 to-amber-600 rounded-full mr-4 shadow-lg">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Liste des Produits
              </h1>
              <p className="text-gray-600">
                Gérer l'inventaire de vos produits
              </p>
            </div>
          </div>
          
          <button
            onClick={handleAdd}
            className="flex items-center bg-gradient-to-r from-orange-600 to-amber-600 text-white px-4 py-2 rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
          >
            <Plus className="w-5 h-5 mr-2" />
            Nouveau Produit
          </button>
        </div>

        {/* Alert Messages */}
        {error && (
          <div className="mb-6 rounded-lg p-4 border-l-4 border-red-400 bg-red-50 text-red-800 shadow-sm">
            <div className="flex items-center">
              <AlertCircle className="w-5 h-5 mr-3" />
              <span className="font-medium">{error}</span>
            </div>
          </div>
        )}

        {successMessage && (
          <div className="mb-6 rounded-lg p-4 border-l-4 border-green-400 bg-green-50 text-green-800 shadow-sm">
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 mr-3" />
              <span className="font-medium">{successMessage}</span>
            </div>
          </div>
        )}

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-md p-4 mb-6 border border-gray-100">
          <div className="relative max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Rechercher un produit..."
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-gray-50 focus:bg-white transition-all duration-200"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Produit
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Détails
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Stock
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredProduits.map((produit) => (
                  <tr key={produit._id} className="hover:bg-gray-50 transition-colors duration-150">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 bg-orange-100 rounded-full flex items-center justify-center">
                          <Package className="h-5 w-5 text-orange-600" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {produit.nom}
                          </div>
                          <div className="text-sm text-gray-500">
                            <Tag className="h-3 w-3 inline mr-1" />
                            {produit.typeProduit}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        <div className="flex items-center mb-1">
                          <FileText className="h-4 w-4 text-gray-400 mr-2" />
                          <span className="truncate max-w-xs">
                            {produit.description}
                          </span>
                        </div>
                        <div className="flex items-center text-lg font-semibold text-orange-600">
                          {produit.prix} DT
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <BarChart3 className="h-4 w-4 text-gray-400 mr-2" />
                        <span className={`text-sm font-medium ${getQuantityColor(produit.quantiteStock)}`}>
                          {produit.quantiteStock} unités
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(produit.statutProduit)}`}>
                        {getStatusIcon(produit.statutProduit)}
                        {produit.statutProduit}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={() => handleEdit(produit._id)}
                          className="text-orange-600 hover:text-orange-900 bg-orange-50 p-2 rounded-lg hover:bg-orange-100 transition-colors duration-200"
                          title="Modifier"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(produit._id)}
                          disabled={deleteLoading === produit._id}
                          className="text-red-600 hover:text-red-900 bg-red-50 p-2 rounded-lg hover:bg-red-100 transition-colors duration-200 disabled:opacity-50"
                          title="Supprimer"
                        >
                          {deleteLoading === produit._id ? (
                            <Loader className="h-4 w-4 animate-spin" />
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredProduits.length === 0 && (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center justify-center text-gray-500">
                        <Box className="h-12 w-12 mb-4 text-gray-300" />
                        <p className="text-lg font-medium">Aucun produit trouvé</p>
                        <p className="mt-1">
                          {searchTerm ? "Essayez de modifier vos critères de recherche" : "Commencez par ajouter un nouveau produit"}
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}