import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Tag,
  FileText,
  Image as ImageIcon,
  Layers,
  CheckCircle,
  AlertCircle,
  Plus,
  FolderPlus,
} from "lucide-react";

export default function AddCategorie() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nomCategorie: "",
    descriptionCategorie: "",
    typeCategorie: "",
    imageCategorie: "",
  });

  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Erreur lors de l'ajout");

      setMessage("Catégorie ajoutée avec succès !");
      setIsSuccess(true);

      // Reset form
      setFormData({
        nomCategorie: "",
        descriptionCategorie: "",
        typeCategorie: "",
        imageCategorie: "",
      });

      setTimeout(() => {
        setMessage("");
        setIsSuccess(false);
        navigate("/listecategorie");
      }, 2000);
    } catch (error) {
      setMessage(error.message);
      setIsSuccess(false);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full mb-4 shadow-lg">
            <FolderPlus className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Ajouter une Catégorie
          </h1>
          <p className="text-gray-600 max-w-md mx-auto">
            Remplissez les informations ci-dessous pour créer une nouvelle catégorie.
          </p>
        </div>

        {/* Alert Messages */}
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
          <div className="p-6 sm:p-8 space-y-6">
            {/* Nom */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom de la catégorie <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="nomCategorie"
                  value={formData.nomCategorie}
                  onChange={handleChange}
                  placeholder="Ex: Produits Électroniques"
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition bg-gray-50 focus:bg-white"
                  required
                />
                <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </div>

            {/* Description */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <div className="relative">
                <textarea
                  name="descriptionCategorie"
                  value={formData.descriptionCategorie}
                  onChange={handleChange}
                  placeholder="Ajoutez une brève description..."
                  rows={3}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition bg-gray-50 focus:bg-white"
                />
                <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              </div>
            </div>

            {/* Type */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Type
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="typeCategorie"
                  value={formData.typeCategorie}
                  onChange={handleChange}
                  placeholder="Ex: Accessoires, Services..."
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition bg-gray-50 focus:bg-white"
                />
                <Layers className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </div>

            {/* Image URL */}
            <div className="relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Image (URL)
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="imageCategorie"
                  value={formData.imageCategorie}
                  onChange={handleChange}
                  placeholder="http://..."
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition bg-gray-50 focus:bg-white"
                />
                <ImageIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 p-6 bg-gray-50 border-t border-gray-200">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 sm:flex-none sm:px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="flex items-center justify-center">
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Enregistrement...
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5 mr-2" />
                    Ajouter la Catégorie
                  </>
                )}
              </div>
            </button>

            <button
              type="button"
              onClick={() =>
                setFormData({
                  nomCategorie: "",
                  descriptionCategorie: "",
                  typeCategorie: "",
                  imageCategorie: "",
                })
              }
              className="flex-1 sm:flex-none sm:px-8 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Réinitialiser
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
