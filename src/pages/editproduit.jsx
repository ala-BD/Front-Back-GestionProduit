import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Package,
  DollarSign,
  Hash,
  FileText,
  Image,
  Save,
  AlertCircle,
  CheckCircle,
  ArrowLeft,
  BarChart3,
  Type
} from "lucide-react";

export default function EditProduit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    nom: "",
    description: "",
    prix: 0,
    quantiteStock: 0,
    typeProduit: "",
    imageURL: "",
    statutProduit: "disponible",
  });

  // Fetch product data by ID
  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:5000/api/produits/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Produit non trouvé");
        return res.json();
      })
      .then((data) => {
        setFormData({
          nom: data.nom || "",
          description: data.description || "",
          prix: data.prix || 0,
          quantiteStock: data.quantiteStock || 0,
          typeProduit: data.typeProduit || "",
          imageURL: data.imageURL || "",
          statutProduit: data.statutProduit || "disponible",
        });
        setError("");
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const res = await fetch(`http://localhost:5000/api/produits/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "Erreur lors de la mise à jour");
      }

      setMessage("Produit mis à jour avec succès !");
      setIsSuccess(true);

      setTimeout(() => {
        navigate("/listeproduit");
      }, 2000);
    } catch (err) {
      setMessage(err.message);
      setIsSuccess(false);
    } finally {
      setSaving(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "disponible":
        return "text-green-600 bg-green-50 border-green-200";
      case "en rupture":
        return "text-red-600 bg-red-50 border-red-200";
      case "archivé":
        return "text-gray-600 bg-gray-50 border-gray-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 flex items-center justify-center">
      <div className="text-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Chargement du produit...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-full mb-4 shadow-lg">
            <Package className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Modifier le Produit
          </h1>
          <p className="text-gray-600 max-w-md mx-auto">
            Mettez à jour les informations du produit ci-dessous.
          </p>
        </div>

        {/* Message */}
        {message && (
          <div
            className={`mb-6 mx-auto max-w-2xl rounded-lg p-4 border-l-4 shadow-sm transition-all duration-300 ${
              isSuccess
                ? "bg-green-50 border-green-400 text-green-800"
                : "bg-red-50 border-red-400 text-red-800"
            }`}
          >
            <div className="flex items-center">
              {isSuccess ? (
                <CheckCircle className="w-5 h-5 mr-3" />
              ) : (
                <AlertCircle className="w-5 h-5 mr-3" />
              )}
              <span className="font-medium">{message}</span>
            </div>
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
        >
          <div className="p-6 sm:p-8">
            {/* Informations de base */}
            <div className="mb-8">
              <div className="flex items-center mb-6">
                <Package className="w-6 h-6 text-indigo-600 mr-3" />
                <h2 className="text-xl font-semibold text-gray-900">
                  Informations du Produit
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Nom */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom *
                  </label>
                  <input
                    type="text"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    required
                    placeholder="Nom du produit"
                    className="w-full pl-11 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 bg-gray-50 focus:bg-white"
                  />
                  <Package className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 mt-5" />
                </div>

                {/* Type */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type *
                  </label>
                  <input
                    type="text"
                    name="typeProduit"
                    value={formData.typeProduit}
                    onChange={handleChange}
                    required
                    placeholder="Type de produit"
                    className="w-full pl-11 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 bg-gray-50 focus:bg-white"
                  />
                  <Type className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 mt-5" />
                </div>
              </div>

              {/* Description */}
              <div className="relative mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  placeholder="Description détaillée du produit"
                  rows="4"
                  className="w-full pl-11 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 bg-gray-50 focus:bg-white"
                />
                <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 mt-10" />
              </div>
            </div>

            {/* Prix et Stock */}
            <div className="mb-8">
              <div className="flex items-center mb-6">
                <BarChart3 className="w-6 h-6 text-blue-600 mr-3" />
                <h2 className="text-xl font-semibold text-gray-900">
                  Détails du Stock et Prix
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Prix */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prix (€) *
                  </label>
                  <input
                    type="number"
                    name="prix"
                    value={formData.prix}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    required
                    className="w-full pl-11 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-50 focus:bg-white"
                  />
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 mt-5" />
                </div>

                {/* Quantité */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quantité en stock *
                  </label>
                  <input
                    type="number"
                    name="quantiteStock"
                    value={formData.quantiteStock}
                    onChange={handleChange}
                    min="0"
                    required
                    className="w-full pl-11 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-50 focus:bg-white"
                  />
                  <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 mt-5" />
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="mb-8">
              <div className="flex items-center mb-6">
                <Image className="w-6 h-6 text-purple-600 mr-3" />
                <h2 className="text-xl font-semibold text-gray-900">
                  Image du Produit
                </h2>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  URL de l'image
                </label>
                <input
                  type="text"
                  name="imageURL"
                  value={formData.imageURL}
                  onChange={handleChange}
                  placeholder="https://exemple.com/image.jpg"
                  className="w-full pl-11 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-purple-500 bg-gray-50 focus:bg-white"
                />
                <Image className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 mt-5" />
              </div>

              {/* Aperçu de l'image */}
              {formData.imageURL && (
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Aperçu de l'image
                  </label>
                  <div className="border rounded-lg p-2 bg-gray-50">
                    <img
                      src={formData.imageURL}
                      alt="Aperçu"
                      className="h-40 object-contain mx-auto"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Statut */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-4">
                Statut du Produit *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {["disponible", "en rupture", "archivé"].map((status) => (
                  <label key={status} className="relative cursor-pointer">
                    <input
                      type="radio"
                      name="statutProduit"
                      value={status}
                      checked={formData.statutProduit === status}
                      onChange={handleChange}
                      className="sr-only"
                      required
                    />
                    <div
                      className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                        formData.statutProduit === status
                          ? getStatusColor(status) + " border-current"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="text-center">
                        <div
                          className={`w-3 h-3 rounded-full mx-auto mb-2 ${
                            status === "disponible"
                              ? "bg-green-500"
                              : status === "en rupture"
                              ? "bg-red-500"
                              : "bg-gray-500"
                          }`}
                        ></div>
                        <span className="font-medium capitalize">{status}</span>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Boutons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-200">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 sm:flex-none sm:px-8 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="flex items-center justify-center">
                  {saving ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Enregistrement...
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5 mr-2" />
                      Enregistrer
                    </>
                  )}
                </div>
              </button>

              <button
                type="button"
                onClick={() => navigate("/listeproduit")}
                className="flex-1 sm:flex-none sm:px-8 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Retour
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}