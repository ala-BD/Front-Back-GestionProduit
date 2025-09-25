import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  MapPin,
  Building,
  Globe,
  Hash,
  Shield,
  Save,
  AlertCircle,
  CheckCircle
} from "lucide-react";

export default function EditAdmin() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    mdp: "",
    statut: "actif",
    adresse: { rue: "", ville: "", codePostal: "", pays: "" },
  });

  // Charger les données
  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:5000/api/admins/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Administrateur non trouvé");
        return res.json();
      })
      .then((data) => {
        setFormData({
          nom: data.nom || "",
          prenom: data.prenom || "",
          email: data.email || "",
          mdp: "",
          statut: data.statut || "actif",
          adresse: {
            rue: data.adresse?.rue || "",
            ville: data.adresse?.ville || "",
            codePostal: data.adresse?.codePostal || "",
            pays: data.adresse?.pays || "",
          },
        });
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  // Gestion des champs
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("adresse.")) {
      const key = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        adresse: { ...prev.adresse, [key]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Enregistrement
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    const updatedData = { ...formData };
    if (!updatedData.mdp) delete updatedData.mdp;

    try {
      const res = await fetch(`http://localhost:5000/api/admins/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Erreur lors de la mise à jour");

      setMessage("Administrateur mis à jour avec succès !");
      setIsSuccess(true);

      setTimeout(() => {
        navigate("/listeadmin");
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

  if (loading) return <div className="text-center p-8">Chargement...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-full mb-4 shadow-lg">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Modifier un Administrateur
          </h1>
          <p className="text-gray-600 max-w-md mx-auto">
            Mettez à jour les informations de l’administrateur ci-dessous.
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
            {/* Infos personnelles */}
            <div className="mb-8">
              <div className="flex items-center mb-6">
                <User className="w-6 h-6 text-indigo-600 mr-3" />
                <h2 className="text-xl font-semibold text-gray-900">
                  Informations Personnelles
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
                    placeholder="Nom"
                    className="w-full pl-11 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 bg-gray-50 focus:bg-white"
                  />
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>

                {/* Prénom */}
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prénom *
                  </label>
                  <input
                    type="text"
                    name="prenom"
                    value={formData.prenom}
                    onChange={handleChange}
                    required
                    placeholder="Prénom"
                    className="w-full pl-11 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 bg-gray-50 focus:bg-white"
                  />
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
              </div>

              {/* Email et mot de passe */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="email@exemple.com"
                    className="w-full pl-11 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 bg-gray-50 focus:bg-white"
                  />
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>

                <div className="relative">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nouveau mot de passe
                  </label>
                  <input
                    type="password"
                    name="mdp"
                    value={formData.mdp}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full pl-11 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 bg-gray-50 focus:bg-white"
                  />
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>

            {/* Adresse */}
            <div className="mb-8">
              <div className="flex items-center mb-6">
                <MapPin className="w-6 h-6 text-blue-600 mr-3" />
                <h2 className="text-xl font-semibold text-gray-900">Adresse</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2 relative">
                  <input
                    type="text"
                    name="adresse.rue"
                    value={formData.adresse.rue}
                    onChange={handleChange}
                    placeholder="Rue"
                    className="w-full pl-11 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-50 focus:bg-white"
                  />
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
                <div className="relative">
                  <input
                    type="text"
                    name="adresse.ville"
                    value={formData.adresse.ville}
                    onChange={handleChange}
                    placeholder="Ville"
                    className="w-full pl-11 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-50 focus:bg-white"
                  />
                  <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
                <div className="relative">
                  <input
                    type="text"
                    name="adresse.codePostal"
                    value={formData.adresse.codePostal}
                    onChange={handleChange}
                    placeholder="Code Postal"
                    className="w-full pl-11 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-50 focus:bg-white"
                  />
                  <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
                <div className="md:col-span-2 relative">
                  <input
                    type="text"
                    name="adresse.pays"
                    value={formData.adresse.pays}
                    onChange={handleChange}
                    placeholder="Pays"
                    className="w-full pl-11 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-50 focus:bg-white"
                  />
                  <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>

            {/* Statut */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-700 mb-4">
                Statut de l’Administrateur
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {["actif", "inactif", "bloqué"].map((status) => (
                  <label key={status} className="relative cursor-pointer">
                    <input
                      type="radio"
                      name="statut"
                      value={status}
                      checked={formData.statut === status}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <div
                      className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                        formData.statut === status
                          ? getStatusColor(status) + " border-current"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="text-center">
                        <div
                          className={`w-3 h-3 rounded-full mx-auto mb-2 ${
                            status === "actif"
                              ? "bg-green-500"
                              : status === "inactif"
                              ? "bg-yellow-500"
                              : "bg-red-500"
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
                onClick={() => navigate("/listeadmin")}
                className="flex-1 sm:flex-none sm:px-8 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-200"
              >
                Annuler
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
