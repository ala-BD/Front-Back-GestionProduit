import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Catalogue() {
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduits = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/produits");
        if (!response.ok) throw new Error("Erreur lors de la récupération des produits");
        const data = await response.json();
        setProduits(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduits();
  }, []);

  if (loading) return <div className="text-center mt-10">Chargement des produits...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">Erreur : {error}</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Catalogue des produits</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {produits.map((produit) => (
          <div key={produit._id} className="border rounded-lg p-4 shadow hover:shadow-lg transition duration-200">
            {produit.imageURL && (
              <img src={produit.imageURL} alt={produit.nom} className="w-full h-40 object-cover rounded-md mb-3" />
            )}
            <h3 className="text-xl font-semibold">{produit.nom}</h3>
            <p className="text-gray-600 text-sm mb-2">{produit.description.slice(0, 50)}...</p>
            <p className="text-gray-800 font-medium">Prix: {produit.prix} TND</p>
            <p className="text-gray-800 font-medium">Quantité: {produit.quantiteStock}</p>
            <p className="text-gray-600 text-sm mb-2">
              Fournisseur: {produit.fournisseurId?.nom || "Inconnu"}
            </p>
            <button
              onClick={() => navigate(`/catalogue/${produit._id}`)}
              className="mt-2 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
            >
              Voir détails
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
