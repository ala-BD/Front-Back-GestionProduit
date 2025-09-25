import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditFournisseur() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    mdp: "",
    statut: "actif",
    adresse: { rue: "", ville: "", codePostal: "", pays: "" },
    nomentreprise: "",
    sirete: "",
    contactprincipal: "",
  });

  // Fetch fournisseur data
  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:5000/api/fournisseurs/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Fournisseur non trouvé");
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
          nomentreprise: data.nomentreprise || "",
          sirete: data.sirete || "",
          contactprincipal: data.contactprincipal || "",
        });
        setError("");
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  // Handle input change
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

  // Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const updatedData = { ...formData };
    if (!updatedData.mdp) delete updatedData.mdp;

    try {
      const res = await fetch(`http://localhost:5000/api/fournisseurs/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || "Erreur lors de la mise à jour");
      }

      navigate("/listefournisseur");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-6 text-gray-600">Chargement du fournisseur...</div>;
  if (error && !saving) return <div className="p-6 text-red-600">Erreur: {error}</div>;

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">Modifier le Fournisseur</h2>
      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Champs de base */}
        <div>
          <label className="block mb-1 font-medium">Nom *</label>
          <input
            type="text"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Prénom *</label>
          <input
            type="text"
            name="prenom"
            value={formData.prenom}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Mot de passe (laisser vide pour ne pas changer)</label>
          <input
            type="password"
            name="mdp"
            value={formData.mdp}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Statut *</label>
          <select
            name="statut"
            value={formData.statut}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="actif">Actif</option>
            <option value="inactif">Inactif</option>
            <option value="bloqué">Bloqué</option>
          </select>
        </div>

        {/* Champs spécifiques fournisseur */}
        <div>
          <label className="block mb-1 font-medium">Nom de l'entreprise *</label>
          <input
            type="text"
            name="nomentreprise"
            value={formData.nomentreprise}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">SIRET *</label>
          <input
            type="text"
            name="sirete"
            value={formData.sirete}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Contact principal *</label>
          <input
            type="text"
            name="contactprincipal"
            value={formData.contactprincipal}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Adresse */}
        <fieldset className="border-t pt-4 mt-4">
          <legend className="font-semibold mb-4">Adresse</legend>
          {["rue", "ville", "codePostal", "pays"].map((field) => (
            <div className="mb-3" key={field}>
              <label className="block mb-1 font-medium">{field.charAt(0).toUpperCase() + field.slice(1)}</label>
              <input
                type="text"
                name={`adresse.${field}`}
                value={formData.adresse[field]}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          ))}
        </fieldset>

        {error && saving && <div className="text-red-600 mt-2">{error}</div>}

        <button
          type="submit"
          disabled={saving}
          className={`w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition ${saving ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {saving ? "Enregistrement..." : "Enregistrer"}
        </button>
      </form>
    </div>
  );
}
