import React, { useState } from 'react';
import { 
  Users, 
  Target, 
  Award, 
  Heart, 
  Globe, 
  Zap, 
  Star, 
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Instagram,
  Play,
  CheckCircle,
  Search,
  Filter,
  Eye,
  ShoppingCart,
  X,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import { Link, useLocation } from "react-router-dom";

// Composant Navbar identique à celui de la page d'accueil
function Navbar() {
  const location = useLocation();
  const navItems = [
    { path: "/", label: "Home" },
    { path: "/AboutUs", label: "About Us" },
    { path: "/register", label: "Register" },
    { path: "/login", label: "Login" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/10 backdrop-blur-md border-b border-white/20">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
        >
          Boutique
        </Link>

        {/* Menu */}
        <div className="flex gap-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`relative font-semibold transition-colors ${
                location.pathname === item.path
                  ? "text-purple-600"
                  : "text-gray-700 hover:text-purple-500"
              }`}
            >
              {item.label}
              {location.pathname === item.path && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full"></span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default function AboutUs() {
  const [activeTab, setActiveTab] = useState('mission');

  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "CEO & Fondatrice",
      image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=300&h=300&fit=crop&crop=face",
      bio: "Visionnaire passionnée avec 15 ans d'expérience dans le e-commerce",
      social: { linkedin: "#", twitter: "#" }
    },
    {
      name: "Michael Chen",
      role: "Directeur Technique",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      bio: "Expert en développement avec une expertise en IA et blockchain",
      social: { linkedin: "#", twitter: "#" }
    },
    {
      name: "Emma Rodriguez",
      role: "Directrice Marketing",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
      bio: "Stratège créative spécialisée en marketing digital et expérience client",
      social: { linkedin: "#", instagram: "#" }
    },
    {
      name: "David Kim",
      role: "Directeur des Opérations",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      bio: "Expert en logistique et optimisation des processus métier",
      social: { linkedin: "#", twitter: "#" }
    }
  ];

  const achievements = [
    { number: "500K+", label: "Clients Satisfaits", icon: Users },
    { number: "50+", label: "Pays Desservis", icon: Globe },
    { number: "99.9%", label: "Disponibilité", icon: Zap },
    { number: "4.9/5", label: "Note Client", icon: Star }
  ];

  const values = [
    {
      icon: Heart,
      title: "Passion",
      description: "Nous mettons notre cœur dans tout ce que nous faisons pour offrir la meilleure expérience à nos clients."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Nous visons toujours l'excellence dans nos produits, services et relations client."
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Nous croyons en la force de l'équipe et en l'importance de travailler ensemble."
    },
    {
      icon: Target,
      title: "Innovation",
      description: "Nous innovons constamment pour rester à la pointe de la technologie et des tendances."
    }
  ];

  const milestones = [
    { year: "2018", title: "Création de l'entreprise", description: "Lancement avec une vision claire et une équipe passionnée" },
    { year: "2019", title: "Premier million de revenus", description: "Expansion rapide et reconnaissance du marché" },
    { year: "2020", title: "Expansion internationale", description: "Ouverture sur 10 nouveaux marchés européens" },
    { year: "2021", title: "Certification ISO", description: "Obtention des certifications qualité et environnementales" },
    { year: "2022", title: "Innovation IA", description: "Intégration de l'intelligence artificielle dans nos services" },
    { year: "2023", title: "500K clients", description: "Franchissement du cap des 500 000 clients actifs" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Navbar */}
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white py-28 pt-32">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-white rounded-full mix-blend-overlay animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-yellow-300 rounded-full mix-blend-overlay animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-40 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-overlay animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        {/* Glassmorphism overlay */}
        <div className="absolute inset-0 backdrop-blur-[1px] bg-gradient-to-r from-black/5 to-transparent"></div>

        <div className="relative container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 border border-white/30 mb-8">
            <Heart className="w-5 h-5 text-pink-300 animate-pulse" />
            <span className="text-sm font-medium">Depuis 2018, nous créons l'avenir</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent leading-tight">
            À Propos de Nous
          </h1>
          
          <p className="text-xl md:text-2xl mb-16 max-w-5xl mx-auto text-white/90 leading-relaxed">
            Nous sommes une équipe passionnée dédiée à révolutionner l'expérience e-commerce 
            en combinant innovation technologique et service client exceptionnel.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="group relative bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-10 py-5 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-3 shadow-2xl hover:shadow-purple-500/30 transform hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
              <Play className="w-6 h-6 relative z-10" />
              <span className="relative z-10">Voir Notre Histoire</span>
            </button>
            <button className="group bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30 px-10 py-5 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-3 transform hover:scale-105">
              <span>Nous Contacter</span>
              <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Wave decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-auto">
            <path fill="#f8fafc" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 -mt-16 relative z-10">
        <div className="container mx-auto px-6">
          <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/50 p-12 mx-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              {achievements.map((achievement, index) => {
                const IconComponent = achievement.icon;
                return (
                  <div key={index} className="text-center group relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-300 scale-110"></div>
                    <div className="relative bg-gradient-to-br from-purple-100 to-pink-100 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-lg">
                      <IconComponent className="w-10 h-10 text-purple-600" />
                    </div>
                    <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-purple-600 mb-3">{achievement.number}</div>
                    <div className="text-gray-600 font-semibold text-lg">{achievement.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values Tabs */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black mb-4 bg-gradient-to-r from-gray-800 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Notre Philosophie
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez ce qui nous motive et guide chacune de nos décisions
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[
              { id: 'mission', label: 'Notre Mission', icon: Target },
              { id: 'vision', label: 'Notre Vision', icon: Globe },
              { id: 'values', label: 'Nos Valeurs', icon: Heart }
            ].map((tab) => {
              const IconComponent = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-3 px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/30'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <IconComponent className="w-5 h-5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="max-w-4xl mx-auto">
            {activeTab === 'mission' && (
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 animate-fade-in">
                <div className="text-center">
                  <div className="bg-gradient-to-br from-purple-100 to-pink-100 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6">
                    <Target className="w-10 h-10 text-purple-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-800">Notre Mission</h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Démocratiser l'accès aux produits de qualité en créant une plateforme e-commerce 
                    innovante, accessible et durable. Nous nous engageons à offrir une expérience 
                    d'achat exceptionnelle tout en soutenant les petites entreprises et en réduisant 
                    notre impact environnemental.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'vision' && (
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 animate-fade-in">
                <div className="text-center">
                  <div className="bg-gradient-to-br from-blue-100 to-indigo-100 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6">
                    <Globe className="w-10 h-10 text-blue-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-800">Notre Vision</h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Devenir la plateforme e-commerce de référence mondiale en révolutionnant 
                    la façon dont les consommateurs découvrent et achètent des produits. 
                    Nous aspirons à créer un écosystème où technologie, durabilité et 
                    satisfaction client convergent pour un avenir meilleur.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'values' && (
              <div className="animate-fade-in">
                <div className="grid md:grid-cols-2 gap-6">
                  {values.map((value, index) => {
                    const IconComponent = value.icon;
                    return (
                      <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                        <div className="flex items-start gap-4">
                          <div className="bg-gradient-to-br from-purple-100 to-pink-100 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                            <IconComponent className="w-6 h-6 text-purple-600" />
                          </div>
                          <div>
                            <h4 className="text-xl font-bold mb-2 text-gray-800">{value.title}</h4>
                            <p className="text-gray-600">{value.description}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black mb-4 bg-gradient-to-r from-gray-800 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Notre Parcours
            </h2>
            <p className="text-xl text-gray-600">Les moments clés de notre évolution</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-purple-400 to-pink-400"></div>
              
              {milestones.map((milestone, index) => (
                <div key={index} className="relative flex items-center mb-12 group">
                  {/* Timeline Dot */}
                  <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full border-4 border-white shadow-lg group-hover:scale-125 transition-transform duration-300"></div>
                  
                  {/* Content */}
                  <div className="ml-16 bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                        {milestone.year}
                      </span>
                      <CheckCircle className="w-6 h-6 text-green-500" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-gray-800">{milestone.title}</h3>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 rounded-full px-6 py-2 text-sm font-semibold mb-6">
              <Users className="w-4 h-4" />
              Notre Dream Team
            </div>
            <h2 className="text-5xl font-black mb-6 bg-gradient-to-r from-gray-800 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Notre Équipe
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Les visionnaires et experts qui donnent vie à notre mission chaque jour
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {teamMembers.map((member, index) => (
              <div key={index} className="group relative">
                {/* Background Card */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-400 rounded-3xl transform rotate-3 opacity-0 group-hover:opacity-20 transition-all duration-300 group-hover:rotate-6"></div>
                
                <div className="relative bg-white rounded-3xl p-8 shadow-xl border border-gray-100/50 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 backdrop-blur-sm">
                  {/* Photo with enhanced styling */}
                  <div className="relative mb-6">
                    <div className="relative w-32 h-32 mx-auto">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full rounded-2xl object-cover shadow-lg ring-4 ring-white group-hover:ring-purple-200 transition-all duration-300"
                      />
                      {/* Gradient overlay on hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-purple-600/30 via-transparent to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      
                      {/* Floating badge */}
                      <div className="absolute -bottom-3 -right-3 w-8 h-8 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg">
                        <div className="w-3 h-3 bg-white rounded-full"></div>
                      </div>
                    </div>
                  </div>

                  {/* Enhanced Info Section */}
                  <div className="text-center space-y-4">
                    <div>
                      <h3 className="text-xl font-black text-gray-800 mb-1">{member.name}</h3>
                      <p className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 font-bold text-sm uppercase tracking-wider">{member.role}</p>
                    </div>
                    
                    <p className="text-gray-600 text-sm leading-relaxed px-2">{member.bio}</p>

                    {/* Enhanced Social Links */}
                    <div className="flex justify-center gap-3 pt-2">
                      {member.social.linkedin && (
                        <a 
                          href={member.social.linkedin} 
                          className="group/social w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center hover:scale-110 hover:rotate-12 transition-all duration-300 shadow-lg hover:shadow-blue-500/30"
                        >
                          <Linkedin className="w-5 h-5 text-white group-hover/social:scale-110 transition-transform" />
                        </a>
                      )}
                      {member.social.twitter && (
                        <a 
                          href={member.social.twitter} 
                          className="group/social w-10 h-10 bg-gradient-to-br from-sky-400 to-sky-500 rounded-xl flex items-center justify-center hover:scale-110 hover:rotate-12 transition-all duration-300 shadow-lg hover:shadow-sky-500/30"
                        >
                          <Twitter className="w-5 h-5 text-white group-hover/social:scale-110 transition-transform" />
                        </a>
                      )}
                      {member.social.instagram && (
                        <a 
                          href={member.social.instagram} 
                          className="group/social w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center hover:scale-110 hover:rotate-12 transition-all duration-300 shadow-lg hover:shadow-pink-500/30"
                        >
                          <Instagram className="w-5 h-5 text-white group-hover/social:scale-110 transition-transform" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Decorative elements */}
                  <div className="absolute top-4 right-4 w-6 h-6 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                  <div className="absolute bottom-4 left-4 w-4 h-4 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-full opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Team Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { number: "50+", label: "Années d'expérience combinées" },
              { number: "15", label: "Projets réussis ensemble" },
              { number: "24/7", label: "Support client dédié" },
              { number: "100%", label: "Engagement qualité" }
            ].map((stat, index) => (
              <div key={index} className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full mix-blend-overlay animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-yellow-300 rounded-full mix-blend-overlay animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-300 rounded-full mix-blend-overlay animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="relative container mx-auto px-6 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 border border-white/30 mb-8">
            <Heart className="w-5 h-5 text-pink-300 animate-pulse" />
            <span className="text-sm font-medium">Prêt à commencer ?</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-black mb-8 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
            Rejoignez Notre Aventure
          </h2>
          
          <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-white/90 leading-relaxed">
            Découvrez nos produits exceptionnels et faites partie de notre communauté grandissante de clients satisfaits
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center max-w-md mx-auto">
            <button className="group relative bg-white text-purple-900 hover:bg-gray-50 px-8 py-4 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-3 transform hover:scale-105 shadow-2xl hover:shadow-white/20">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              <span className="relative z-10">Découvrir Nos Produits</span>
              <ChevronRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="group border-2 border-white/30 hover:border-white hover:bg-white/10 backdrop-blur-sm px-8 py-4 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center gap-3 transform hover:scale-105">
              <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              <span>Nous Contacter</span>
            </button>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-400 fill-current" />
              <span className="text-sm">4.9/5 étoiles</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span className="text-sm">+500K clients</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5" />
              <span className="text-sm">50+ pays</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}