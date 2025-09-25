import React, { useState } from "react";

export default function Register() {
  const [type, setType] = useState("client"); // client ou fournisseur
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    mdp: "",
    rue: "",
    ville: "",
    codePostal: "",
    pays: "",
    // Fournisseur only
    nomentreprise: "",
    sirete: "",
    contactprincipal: ""
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    const url =
      type === "client"
        ? "http://localhost:5000/api/clients"
        : "http://localhost:5000/api/fournisseurs";

    // Préparer l'objet pour le backend
    let payload;
    if (type === "client") {
      payload = {
        nom: formData.nom,
        prenom: formData.prenom,
        email: formData.email,
        mdp: formData.mdp,
        adresse: {
          rue: formData.rue,
          ville: formData.ville,
          codePostal: formData.codePostal,
          pays: formData.pays
        }
      };
    } else {
      payload = {
        nom: formData.nom,
        prenom: formData.prenom,
        email: formData.email,
        mdp: formData.mdp,
        adresse: {
          rue: formData.rue,
          ville: formData.ville,
          codePostal: formData.codePostal,
          pays: formData.pays
        },
        nomentreprise: formData.nomentreprise,
        sirete: formData.sirete,
        contactprincipal: formData.contactprincipal
      };
    }

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok) {
        alert("Inscription réussie !");
        setFormData({
          nom: "",
          prenom: "",
          email: "",
          mdp: "",
          rue: "",
          ville: "",
          codePostal: "",
          pays: "",
          nomentreprise: "",
          sirete: "",
          contactprincipal: ""
        });
      } else {
        alert(data.message || "Erreur lors de l'inscription");
      }
    } catch (err) {
      alert("Erreur réseau : " + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full space-y-8 p-10 bg-white rounded-xl shadow-lg z-10">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-bold text-gray-900">Créer un compte</h2>
          <p className="mt-2 text-sm text-gray-600">Rejoignez-nous en remplissant le formulaire ci-dessous</p>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg mb-6">
          <div className="flex items-center justify-center space-x-6">
            <label className="flex items-center cursor-pointer">
              <div className="relative">
                <input
                  type="radio"
                  name="type"
                  value="client"
                  checked={type === "client"}
                  onChange={() => setType("client")}
                  className="sr-only"
                />
                <div className={`w-10 h-10 flex items-center justify-center rounded-full border-2 ${type === "client" ? 'border-blue-600 bg-blue-100' : 'border-gray-300'}`}>
                  {type === "client" && (
                    <div className="w-4 h-4 rounded-full bg-blue-600"></div>
                  )}
                </div>
              </div>
              <span className="ml-2 text-gray-700 font-medium">Client</span>
            </label>
            
            <label className="flex items-center cursor-pointer">
              <div className="relative">
                <input
                  type="radio"
                  name="type"
                  value="fournisseur"
                  checked={type === "fournisseur"}
                  onChange={() => setType("fournisseur")}
                  className="sr-only"
                />
                <div className={`w-10 h-10 flex items-center justify-center rounded-full border-2 ${type === "fournisseur" ? 'border-blue-600 bg-blue-100' : 'border-gray-300'}`}>
                  {type === "fournisseur" && (
                    <div className="w-4 h-4 rounded-full bg-blue-600"></div>
                  )}
                </div>
              </div>
              <span className="ml-2 text-gray-700 font-medium">Fournisseur</span>
            </label>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-1">
                Nom
              </label>
              <input
                id="nom"
                name="nom"
                type="text"
                value={formData.nom}
                onChange={handleChange}
                className="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Votre nom"
                required
              />
            </div>

            <div>
              <label htmlFor="prenom" className="block text-sm font-medium text-gray-700 mb-1">
                Prénom
              </label>
              <input
                id="prenom"
                name="prenom"
                type="text"
                value={formData.prenom}
                onChange={handleChange}
                className="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Votre prénom"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
              placeholder="votre@email.com"
              required
            />
          </div>

          <div>
            <label htmlFor="mdp" className="block text-sm font-medium text-gray-700 mb-1">
              Mot de passe
            </label>
            <input
              id="mdp"
              name="mdp"
              type="password"
              value={formData.mdp}
              onChange={handleChange}
              className="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
              placeholder="Créez un mot de passe sécurisé"
              required
            />
          </div>

          <div className="border-t border-gray-200 pt-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Adresse</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label htmlFor="rue" className="block text-sm font-medium text-gray-700 mb-1">
                  Rue
                </label>
                <input
                  id="rue"
                  name="rue"
                  type="text"
                  placeholder="Numéro et nom de rue"
                  value={formData.rue}
                  onChange={handleChange}
                  className="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="ville" className="block text-sm font-medium text-gray-700 mb-1">
                  Ville
                </label>
                <input
                  id="ville"
                  name="ville"
                  type="text"
                  placeholder="Ville"
                  value={formData.ville}
                  onChange={handleChange}
                  className="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="codePostal" className="block text-sm font-medium text-gray-700 mb-1">
                  Code Postal
                </label>
                <input
                  id="codePostal"
                  name="codePostal"
                  type="text"
                  placeholder="Code postal"
                  value={formData.codePostal}
                  onChange={handleChange}
                  className="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                  required
                />
              </div>
              
              <div className="md:col-span-2">
                <label htmlFor="pays" className="block text-sm font-medium text-gray-700 mb-1">
                  Pays
                </label>
                <input
                  id="pays"
                  name="pays"
                  type="text"
                  placeholder="Pays"
                  value={formData.pays}
                  onChange={handleChange}
                  className="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                  required
                />
              </div>
            </div>
          </div>

          {type === "fournisseur" && (
            <div className="border-t border-gray-200 pt-4">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Informations Entreprise</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label htmlFor="nomentreprise" className="block text-sm font-medium text-gray-700 mb-1">
                    Nom de l'entreprise
                  </label>
                  <input
                    id="nomentreprise"
                    name="nomentreprise"
                    type="text"
                    placeholder="Nom officiel de votre entreprise"
                    value={formData.nomentreprise}
                    onChange={handleChange}
                    className="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                    required={type === "fournisseur"}
                  />
                </div>
                
                <div>
                  <label htmlFor="sirete" className="block text-sm font-medium text-gray-700 mb-1">
                    Numéro SIRET
                  </label>
                  <input
                    id="sirete"
                    name="sirete"
                    type="text"
                    placeholder="14 chiffres"
                    value={formData.sirete}
                    onChange={handleChange}
                    className="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                    required={type === "fournisseur"}
                  />
                </div>
                
                <div>
                  <label htmlFor="contactprincipal" className="block text-sm font-medium text-gray-700 mb-1">
                    Contact principal
                  </label>
                  <input
                    id="contactprincipal"
                    name="contactprincipal"
                    type="text"
                    placeholder="Personne à contacter"
                    value={formData.contactprincipal}
                    onChange={handleChange}
                    className="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                    required={type === "fournisseur"}
                  />
                </div>
              </div>
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out"
            >
              {isLoading ? (
                <span>Inscription en cours...</span>
              ) : (
                <span>Créer mon compte</span>
              )}
            </button>
          </div>
          
          <div className="text-center">
            <p className="text-sm text-gray-600">
              Vous avez déjà un compte?{' '}
              <a href="/login" className="font-medium text-blue-600 hover:text-blue-500">
                Se connecter
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}