import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export default function EditClient() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    mdp: '',
    statut: 'actif',
    adresse: {
      rue: '',
      ville: '',
      codePostal: '',
      pays: '',
    },
  });

  // Fetch client data on mount
  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:5000/api/clients/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Client non trouvé');
        return res.json();
      })
      .then(data => {
        setFormData({
          nom: data.nom || '',
          prenom: data.prenom || '',
          email: data.email || '',
          mdp: '', // empty password field by default
          statut: data.statut || 'actif',
          adresse: {
            rue: data.adresse?.rue || '',
            ville: data.adresse?.ville || '',
            codePostal: data.adresse?.codePostal || '',
            pays: data.adresse?.pays || '',
          },
        });
        setError('');
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('adresse.')) {
      const key = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        adresse: { ...prev.adresse, [key]: value },
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  // Submit PATCH request
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    // Prepare data to update
    const updatedData = { ...formData };
    if (!updatedData.mdp) delete updatedData.mdp; // don't send empty password

    try {
      const res = await fetch(`http://localhost:5000/api/clients/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || 'Erreur lors de la mise à jour');
      }

      // Success — navigate back to client list
      navigate('/listeclient');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-6 text-gray-600">Chargement du client...</div>;
  if (error && !saving) return <div className="p-6 text-red-600">Erreur: {error}</div>;

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-6">Modifier le client</h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block font-medium mb-1">Nom *</label>
          <input
            type="text"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Prénom *</label>
          <input
            type="text"
            name="prenom"
            value={formData.prenom}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">
            Mot de passe (laisser vide pour ne pas changer)
          </label>
          <input
            type="password"
            name="mdp"
            value={formData.mdp}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Statut *</label>
          <select
            name="statut"
            value={formData.statut}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="actif">Actif</option>
            <option value="inactif">Inactif</option>
            <option value="bloqué">Bloqué</option>
          </select>
        </div>

        <fieldset className="border-t pt-4 mt-4">
          <legend className="font-semibold mb-4">Adresse</legend>

          <div className="mb-3">
            <label className="block font-medium mb-1">Rue</label>
            <input
              type="text"
              name="adresse.rue"
              value={formData.adresse.rue}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="mb-3">
            <label className="block font-medium mb-1">Ville</label>
            <input
              type="text"
              name="adresse.ville"
              value={formData.adresse.ville}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="mb-3">
            <label className="block font-medium mb-1">Code Postal</label>
            <input
              type="text"
              name="adresse.codePostal"
              value={formData.adresse.codePostal}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Pays</label>
            <input
              type="text"
              name="adresse.pays"
              value={formData.adresse.pays}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </fieldset>

        {error && saving && (
          <div className="text-red-600 mt-2">{error}</div>
        )}

        <div className="pt-6">
          <button
            type="submit"
            disabled={saving}
            className={`w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition ${
              saving ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {saving ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </div>
      </form>
    </div>
  );
}
