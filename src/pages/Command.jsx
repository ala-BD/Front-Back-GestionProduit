import React, { useEffect, useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import {jwtDecode} from "jwt-decode";

export default function Command() {
  const location = useLocation();
  const navigate = useNavigate();
  const { produitId, fournisseurId } = location.state || {};
  const [produit, setProduit] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [adress, setAdress] = useState("");
  const [clientId, setClientId] = useState(null);

  // Decode JWT to get clientId
  useEffect(() => {
    const token = sessionStorage.getItem("authtoken"); // or sessionStorage
    if (!token) {
      alert("Vous devez être connecté !");
      navigate("/login");
      return;
    }

    try {
      const decoded = jwtDecode(token);
      setClientId(decoded.id); // assuming your JWT payload has { id: "..." }
    } catch (err) {
      console.error("Token invalide", err);
      alert("Token invalide, veuillez vous reconnecter");
      navigate("/login");
    }
  }, [navigate]);

  useEffect(() => {
    if (!produitId) return;

    const fetchProduit = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/produits/${produitId}`);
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
  }, [produitId]);

  const handleConfirmCommand = async () => {
    if (!quantity || quantity <= 0) return alert("Quantité invalide");
    if (!adress) return alert("Veuillez entrer une adresse de livraison");
    if (!clientId) return alert("Impossible de récupérer l'ID client");

    const totalPrix = produit.prix * quantity;

    try {
      const response = await fetch("http://localhost:5000/api/commandes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientId,
          fournisseurId,
          produitId,
          quantity,
          prix: totalPrix,
          adress,
          livraison: "en attente"
        })
      });

      if (!response.ok) throw new Error("Erreur lors de la commande");
      alert("Commande réussie !");
      navigate("/catalogue");
    } catch (err) {
      alert("Erreur : " + err.message);
    }
  };

  if (loading) return <div className="text-center mt-10">Chargement...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;

  return (
    <div className="p-6 max-w-xl mx-auto border rounded-lg shadow-lg mt-6">
      <h1 className="text-2xl font-bold mb-4">Confirmer votre commande</h1>

      {produit && (
        <>
          {produit.imageURL && (
            <img
              src={produit.imageURL}
              alt={produit.nom}
              className="w-full h-64 object-cover rounded-md mb-4"
            />
          )}
          <p className="mb-2"><strong>Nom du produit:</strong> {produit.nom}</p>
          <p className="mb-2"><strong>Description:</strong> {produit.description}</p>
          <p className="mb-2"><strong>Prix unitaire:</strong> {produit.prix} TND</p>
          <p className="mb-2"><strong>Quantité en stock:</strong> {produit.quantiteStock}</p>
          <p className="mb-2"><strong>Fournisseur:</strong> {produit.fournisseurId?.nom || "Inconnu"}</p>

          <div className="mb-2">
            <label className="block mb-1 font-semibold">Quantité:</label>
            <input
              type="number"
              min="1"
              max={produit.quantiteStock}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-full border px-2 py-1 rounded"
            />
          </div>

          <div className="mb-2">
            <label className="block mb-1 font-semibold">Adresse de livraison:</label>
            <input
              type="text"
              value={adress}
              onChange={(e) => setAdress(e.target.value)}
              className="w-full border px-2 py-1 rounded"
              placeholder="Votre adresse"
            />
          </div>

          <p className="mb-2 font-semibold">Prix total: {produit.prix * quantity} TND</p>
        </>
      )}

      <button
        onClick={handleConfirmCommand}
        className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded w-full mt-4"
      >
        Confirmer la commande
      </button>

      <Link to="/catalogue" className="text-blue-600 hover:underline mt-4 block text-center">
        Annuler et revenir au catalogue
      </Link>
    </div>
  );
}
