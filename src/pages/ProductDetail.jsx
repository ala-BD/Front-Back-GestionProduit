import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [produit, setProduit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduit = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/produits/${id}`);
        if (!response.ok) throw new Error("Produit non trouvé");
        const data = await response.json();
        setProduit(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduit();
  }, [id]);

  const handleCommand = () => {
    navigate("/command", {
      state: {
        produitId: produit._id,
        fournisseurId: produit.fournisseurId?._id
      }
    });
  };

  if (loading) return <div className="text-center mt-10">Chargement...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Link to="/catalogue" className="text-blue-600 hover:underline mb-4 inline-block">
        &larr; Retour au catalogue
      </Link>
      <h1 className="text-3xl font-bold mb-4">{produit.nom}</h1>
      {produit.imageURL && (
        <img src={produit.imageURL} alt={produit.nom} className="w-full h-64 object-cover rounded-md mb-4" />
      )}
      <p className="mb-2"><strong>Description:</strong> {produit.description}</p>
      <p className="mb-2"><strong>Prix:</strong> {produit.prix} TND</p>
      <p className="mb-2"><strong>Quantité en stock:</strong> {produit.quantiteStock}</p>
      <p className="mb-2"><strong>Type produit:</strong> {produit.typeProduit}</p>
      <p className="mb-2"><strong>Statut:</strong> {produit.statutProduit || "N/A"}</p>
      <p className="mb-2"><strong>Date ajout:</strong> {new Date(produit.dateAjout).toLocaleDateString()}</p>
      <p className="mb-2"><strong>Fournisseur:</strong> {produit.fournisseurId?.nom || "Inconnu"}</p>

      <button
        onClick={handleCommand}
        className="mt-4 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded w-full"
      >
        Commander
      </button>
    </div>
  );
}
