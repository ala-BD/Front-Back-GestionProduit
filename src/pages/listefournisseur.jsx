import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Edit3,
  Trash2,
  Building,
  Search,
  Plus,
  User,
  Mail,
  MapPin,
  Phone,
  AlertCircle,
  CheckCircle,
  XCircle,
  Loader,
  FileText
} from "lucide-react";

export default function ListeFournisseur() {
  const [fournisseurs, setFournisseurs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteLoading, setDeleteLoading] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const navigate = useNavigate();

  // Récupérer tous les fournisseurs
  const fetchFournisseurs = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/fournisseurs");
      if (!res.ok) throw new Error("Erreur lors du chargement des fournisseurs");
      const data = await res.json();
      setFournisseurs(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFournisseurs();
  }, []);

  // Supprimer un fournisseur
  const handleDelete = async (id) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce fournisseur ?")) return;

    setDeleteLoading(id);
    try {
      const res = await fetch(`http://localhost:5000/api/fournisseurs/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "Erreur lors de la suppression");
      }
      setFournisseurs((prev) => prev.filter((f) => f._id !== id));
      setSuccessMessage("Fournisseur supprimé avec succès");
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (err) {
      setError(err.message);
      setTimeout(() => setError(""), 3000);
    } finally {
      setDeleteLoading(null);
    }
  };

  // Naviguer vers la page d'édition
  const handleEdit = (id) => {
    navigate(`/editfournisseur/${id}`);
  };

  const handleAdd = () => {
    navigate("/addfournisseur");
  };

  // Filtrer les fournisseurs selon le terme de recherche
  const filteredFournisseurs = fournisseurs.filter(fournisseur => 
    fournisseur.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    fournisseur.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    fournisseur.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    fournisseur.nomentreprise.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (fournisseur.contactprincipal && fournisseur.contactprincipal.includes(searchTerm))
  );

  const getStatusIcon = (status) => {
    switch (status) {
      case "actif":
        return <CheckCircle className="w-4 h-4 mr-1" />;
      case "inactif":
        return <AlertCircle className="w-4 h-4 mr-1" />;
      case "bloqué":
        return <XCircle className="w-4 h-4 mr-1" />;
      default:
        return <AlertCircle className="w-4 h-4 mr-1" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "actif":
        return "text-green-600 bg-green-50 border-green-200";
      case "inactif":
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "bloqué":
        return "text-red-600 bg-red-50 border-red-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 text-purple-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Chargement des fournisseurs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between">
          <div className="flex items-center mb-4 sm:mb-0">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mr-4 shadow-lg">
              <Building className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Liste des Fournisseurs
              </h1>
              <p className="text-gray-600">
                Gérer les fournisseurs de votre entreprise
              </p>
            </div>
          </div>
          
          <button
            onClick={handleAdd}
            className="flex items-center bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
          >
            <Plus className="w-5 h-5 mr-2" />
            Nouveau Fournisseur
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
              placeholder="Rechercher un fournisseur..."
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-gray-50 focus:bg-white transition-all duration-200"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Fournisseurs Table */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Fournisseur
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Entreprise
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Adresse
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
                {filteredFournisseurs.map((fournisseur) => (
                  <tr key={fournisseur._id} className="hover:bg-gray-50 transition-colors duration-150">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 bg-purple-100 rounded-full flex items-center justify-center">
                          <User className="h-5 w-5 text-purple-600" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {fournisseur.prenom} {fournisseur.nom}
                          </div>
                          <div className="text-sm text-gray-500">
                            {fournisseur.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Building className="h-4 w-4 text-gray-400 mr-2" />
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {fournisseur.nomentreprise}
                          </div>
                          {fournisseur.sirete && (
                            <div className="text-sm text-gray-500 flex items-center">
                              <FileText className="h-3 w-3 mr-1" />
                              SIRET: {fournisseur.sirete}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {fournisseur.contactprincipal && (
                        <div className="flex items-center text-sm text-gray-500">
                          <Phone className="h-4 w-4 text-gray-400 mr-2" />
                          {fournisseur.contactprincipal}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {fournisseur.adresse ? (
                        <div className="flex items-start">
                          <MapPin className="h-4 w-4 text-gray-400 mr-2 flex-shrink-0 mt-0.5" />
                          <span>
                            {fournisseur.adresse.rue && `${fournisseur.adresse.rue}, `}
                            {fournisseur.adresse.codePostal} {fournisseur.adresse.ville}
                            {fournisseur.adresse.pays && `, ${fournisseur.adresse.pays}`}
                          </span>
                        </div>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(fournisseur.statut)}`}>
                        {getStatusIcon(fournisseur.statut)}
                        {fournisseur.statut}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={() => handleEdit(fournisseur._id)}
                          className="text-purple-600 hover:text-purple-900 bg-purple-50 p-2 rounded-lg hover:bg-purple-100 transition-colors duration-200"
                          title="Modifier"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(fournisseur._id)}
                          disabled={deleteLoading === fournisseur._id}
                          className="text-red-600 hover:text-red-900 bg-red-50 p-2 rounded-lg hover:bg-red-100 transition-colors duration-200 disabled:opacity-50"
                          title="Supprimer"
                        >
                          {deleteLoading === fournisseur._id ? (
                            <Loader className="h-4 w-4 animate-spin" />
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredFournisseurs.length === 0 && (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center justify-center text-gray-500">
                        <Building className="h-12 w-12 mb-4 text-gray-300" />
                        <p className="text-lg font-medium">Aucun fournisseur trouvé</p>
                        <p className="mt-1">
                          {searchTerm ? "Essayez de modifier vos critères de recherche" : "Commencez par ajouter un nouveau fournisseur"}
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