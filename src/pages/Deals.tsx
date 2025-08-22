import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, ShoppingCart, Filter } from 'lucide-react';
import AffiliateCard from '../components/AffiliateCard';
import ProductCard from '../components/ProductCard';

const Deals: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Tous');

  // Sample affiliate data
  const affiliates = [
    {
      title: "PokerStars",
      logo: "https://images.unsplash.com/photo-1559588501-59a118c47e67?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
      description: "Le plus grand site de poker en ligne avec des tournois garantis et des tables cash game 24/7.",
      benefits: [
        "100% jusqu'à 500€ sur votre premier dépôt",
        "Accès à des tournois exclusifs pour les nouveaux joueurs",
        "Application mobile performante pour jouer partout"
      ],
      link: "https://www.pokerstars.fr",
      code: "COACHPRO100",
      category: "Sites de poker"
    },
    {
      title: "Winamax",
      logo: "https://images.unsplash.com/photo-1606166325695-ce8fe5e9a2d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
      description: "Le leader français du poker en ligne avec des tournois exclusifs et une communauté active.",
      benefits: [
        "Bonus de bienvenue de 500€",
        "Tournois Expresso avec des jackpots jusqu'à 1 million d'euros",
        "Séries de tournois exclusives avec des garanties importantes"
      ],
      link: "https://www.winamax.fr",
      code: "PROCOACH",
      category: "Sites de poker"
    },
    {
      title: "GGPoker",
      logo: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
      description: "Réseau international en pleine expansion avec des fonctionnalités innovantes et des tournois à gros prize pools.",
      benefits: [
        "100% jusqu'à 600$ sur votre premier dépôt",
        "Accès au GG Masters et aux WSOP Online",
        "Outils d'analyse intégrés pour améliorer votre jeu"
      ],
      link: "https://www.ggpoker.com",
      code: "POKERCOACH",
      category: "Sites de poker"
    },
    {
      title: "PokerTracker 4",
      logo: "https://images.unsplash.com/photo-1581351721010-8cf859cb14a4?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
      description: "Le logiciel d'analyse de poker le plus complet pour améliorer votre jeu et traquer vos performances.",
      benefits: [
        "15% de réduction sur l'achat de la licence",
        "Accès à toutes les fonctionnalités d'analyse",
        "Support technique prioritaire"
      ],
      link: "https://www.pokertracker.com",
      code: "COACHPT15",
      category: "Logiciels"
    },
    {
      title: "Hold'em Manager 3",
      logo: "https://images.unsplash.com/photo-1511193311914-0346f16efe90?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
      description: "Un outil puissant pour analyser votre jeu et celui de vos adversaires en temps réel.",
      benefits: [
        "10% de réduction sur l'achat de la licence",
        "Base de données optimisée pour des analyses rapides",
        "Intégration avec les principaux sites de poker"
      ],
      link: "https://www.holdemmanager.com",
      code: "COACHPRO10",
      category: "Logiciels"
    },
    {
      title: "Run It Once Training",
      logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
      description: "Plateforme de formation poker créée par Phil Galfond avec des vidéos des meilleurs joueurs mondiaux.",
      benefits: [
        "Premier mois d'abonnement à -50%",
        "Accès à des milliers de vidéos de formation",
        "Communauté active de joueurs"
      ],
      link: "https://www.runitonce.com",
      code: "COACHRIO",
      category: "Formation"
    }
  ];

  // Sample product data
  const products = [
    {
      id: "1",
      title: "Guide Complet du Cash Game",
      price: 29.99,
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      category: "E-books",
      isDigital: true
    },
    {
      id: "2",
      title: "Masterclass MTT Avancée",
      price: 49.99,
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      category: "Vidéos",
      isDigital: true
    },
    {
      id: "3",
      title: "Pack de Jetons Premium",
      price: 79.99,
      image: "https://images.unsplash.com/photo-1606167668584-78701c57f13d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      category: "Équipement",
      isDigital: false
    },
    {
      id: "4",
      title: "Tapis de Poker Professionnel",
      price: 39.99,
      image: "https://images.unsplash.com/photo-1615412704911-55ca9cfcce7b?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      category: "Équipement",
      isDigital: false
    },
    {
      id: "5",
      title: "Analyse GTO pour Débutants",
      price: 19.99,
      image: "https://images.unsplash.com/photo-1511193311914-0346f16efe90?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      category: "E-books",
      isDigital: true
    },
    {
      id: "6",
      title: "T-shirt PokerCoachPro",
      price: 24.99,
      image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      category: "Vêtements",
      isDigital: false
    },
    {
      id: "7",
      title: "Casquette Logo Poker",
      price: 19.99,
      image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      category: "Vêtements",
      isDigital: false
    },
    {
      id: "8",
      title: "Cours Particulier - 1h",
      price: 60.00,
      image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      category: "Coaching",
      isDigital: true
    },
    {
      id: "9",
      title: "Pack Stratégie - 5h",
      price: 275.00,
      image: "https://images.unsplash.com/photo-1606166325695-ce8fe5e9a2d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      category: "Coaching",
      isDigital: true
    }
  ];

  // Combine all items for filtering
  const allItems = [
    ...affiliates.map(item => ({ ...item, type: 'affiliate' })),
    ...products.map(item => ({ ...item, type: 'product' }))
  ];

  // Get unique categories
  const categories = ['Tous', ...new Set([
    ...affiliates.map(item => item.category),
    ...products.map(item => item.category)
  ])];

  // Filter items based on active category
  const filteredItems = allItems.filter(item => 
    activeCategory === 'Tous' || item.category === activeCategory
  );

  // Group filtered items by category for display
  const groupedItems = filteredItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, typeof allItems>);

  return (
    <div>
      {/* Hero Section - Reduced height */}
      <section className="relative py-12 bg-card-pattern bg-cover bg-center">
        <div className="absolute inset-0 bg-poker-black bg-opacity-80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Bons Plans Poker</h1>
            <p className="text-lg text-gray-300">
              Découvrez des offres exclusives pour les sites de poker, des produits sélectionnés 
              et des ressources premium pour améliorer votre jeu.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter Section */}
      <section className="py-6 bg-poker-black">
        <div className="container mx-auto px-4">
          <div className="flex items-center overflow-x-auto pb-2">
            <Filter size={20} className="text-poker-red mr-3 flex-shrink-0" />
            <div className="flex space-x-2">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap ${
                    activeCategory === category
                      ? 'bg-poker-red text-white'
                      : 'bg-poker-dark text-gray-300 hover:bg-poker-gray'
                  }`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Deals Content Section */}
      <section className="py-12 bg-poker-black">
        <div className="container mx-auto px-4">
          {Object.entries(groupedItems).map(([category, items]) => (
            <div key={category} className="mb-16">
              <div className="flex items-center mb-6">
                {category === 'Sites de poker' || category === 'Logiciels' || category === 'Formation' ? (
                  <Gift size={24} className="text-poker-red mr-3" />
                ) : (
                  <ShoppingCart size={24} className="text-poker-red mr-3" />
                )}
                <h2 className="text-2xl font-bold">{category}</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {items.map((item, index) => (
                  item.type === 'affiliate' ? (
                    <AffiliateCard 
                      key={index}
                      title={item.title}
                      logo={item.logo}
                      description={item.description}
                      benefits={item.benefits}
                      link={item.link}
                      code={item.code}
                    />
                  ) : (
                    <ProductCard 
                      key={item.id}
                      id={item.id}
                      title={item.title}
                      price={item.price}
                      image={item.image}
                      category={item.category}
                      isDigital={item.isDigital}
                    />
                  )
                ))}
              </div>
            </div>
          ))}
          
          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-gray-400">Aucun produit ou offre ne correspond à cette catégorie.</p>
              <button 
                className="mt-4 btn-secondary"
                onClick={() => setActiveCategory('Tous')}
              >
                Voir toutes les catégories
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Deals;