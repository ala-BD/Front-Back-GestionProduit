import React, { useState } from "react";
import {
  Package,
  Tag,
  DollarSign,
  Boxes,
  Image as ImageIcon,
  CheckCircle,
  AlertCircle,
  Plus,
  Layers
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AddProduit() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nom: "",
    description: "",
    prix: "",
    quantiteStock: "",
    typeProduit: "",
    imageURL: "",
    statutProduit: "disponible",
  });

  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/api/produits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          prix: Number(formData.prix),
          quantiteStock: Number(formData.quantiteStock),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Erreur lors de l'ajout du produit");

      setMessage("Produit ajouté avec succès !");
      setIsSuccess(true);

      setFormData({
        nom: "",
        description: "",
        prix: "",
        quantiteStock: "",
        typeProduit: "",
        imageURL: "",
        statutProduit: "disponible",
      });

      setTimeout(() => {
        navigate("/listeproduit");
      }, 1500);
    } catch (err) {
      setMessage(err.message);
      setIsSuccess(false);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "disponible":
        return "text-green-600 bg-green-50 border-green-200";
      case "en rupture":
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "archivé":
        return "text-gray-600 bg-gray-50 border-gray-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full shadow-lg mb-4">
            <Package className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Ajouter un Produit
          </h1>
          <p className="text-gray-600 max-w-md mx-auto">
            Remplissez les informations ci-dessous pour créer un nouveau produit
          </p>
        </div>

        {/* Alert */}
        {message && (
          <div
            className={`mb-6 max-w-2xl mx-auto p-4 border-l-4 rounded-lg shadow-sm ${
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
          <div className="p-6 sm:p-8 space-y-10">
            {/* Infos principales */}
            <div>
              <div className="flex items-center mb-6">
                <Tag className="w-6 h-6 text-blue-600 mr-3" />
                <h2 className="text-xl font-semibold text-gray-900">
                  Informations principales
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-6">
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    placeholder="Nom du produit"
                    required
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                  <Package className="absolute left-3 top-11 w-5 h-5 text-gray-400" />
                </div>

                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Décrivez le produit..."
                    required
                    rows="3"
                    className="w-full pl-4 pr-4 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>
              </div>
            </div>

            {/* Prix & Stock */}
            <div>
              <div className="flex items-center mb-6">
                <Boxes className="w-6 h-6 text-indigo-600 mr-3" />
                <h2 className="text-xl font-semibold text-gray-900">Stock & Prix</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prix <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="prix"
                    value={formData.prix}
                    onChange={handleChange}
                    placeholder="0.00"
                    min="0"
                    required
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                  />
                  <DollarSign className="absolute left-3 top-11 w-5 h-5 text-gray-400" />
                </div>

                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quantité en stock <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="quantiteStock"
                    value={formData.quantiteStock}
                    onChange={handleChange}
                    placeholder="0"
                    min="0"
                    required
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                  />
                  <Boxes className="absolute left-3 top-11 w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>

            {/* Type & Image */}
            <div>
              <div className="flex items-center mb-6">
                <Layers className="w-6 h-6 text-purple-600 mr-3" />
                <h2 className="text-xl font-semibold text-gray-900">Détails supplémentaires</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type de produit
                  </label>
                  <input
                    type="text"
                    name="typeProduit"
                    value={formData.typeProduit}
                    onChange={handleChange}
                    placeholder="Catégorie"
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                  />
                  <Tag className="absolute left-3 top-11 w-5 h-5 text-gray-400" />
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
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg bg-gray-50 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                  />
                  <ImageIcon className="absolute left-3 top-11 w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>

            {/* Statut */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4">
                Statut du produit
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
                              ? "bg-yellow-500"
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
                disabled={isLoading}
                className="flex-1 sm:flex-none sm:px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="flex items-center justify-center">
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Ajout en cours...
                    </>
                  ) : (
                    <>
                      <Plus className="w-5 h-5 mr-2" />
                      Ajouter le produit
                    </>
                  )}
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  setFormData({
                    nom: "",
                    description: "",
                    prix: "",
                    quantiteStock: "",
                    typeProduit: "",
                    imageURL: "",
                    statutProduit: "disponible",
                  })
                }
                className="flex-1 sm:flex-none sm:px-8 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-200"
              >
                Réinitialiser
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
