import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import CoachingCard from '../components/CoachingCard';
import ProductCard from '../components/ProductCard';
import AffiliateCard from '../components/AffiliateCard';

const Home: React.FC = () => {
  return (
    <div>
      {/* Hero Section with Coaching Offers */}
      <section className="relative py-16 bg-card-pattern bg-cover bg-center">
        <div className="absolute inset-0 bg-poker-black bg-opacity-80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="max-w-4xl mx-auto text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Développe ton edge et <span className="text-poker-red">dompte les tables !</span>
            </h1>
            <p className="text-xl text-gray-300 mb-6">
              Coaching poker personnalisé pour tous les niveaux. Choisissez l'offre qui correspond à vos besoins et progressez rapidement.
            </p>
          </motion.div>
          
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <CoachingCard 
              title="Pack Express"
              price={60}
              duration={1}
              features={[
                "Analyse d'une session ou d'une main spécifique",
                "Résolution d'un problème technique",
                "Session en visio avec partage d'écran"
              ]}
            />
            
            <CoachingCard 
              title="Pack Stratégie"
              price={275}
              hourlyRate={55}
              duration={5}
              features={[
                "Travail en profondeur sur la prise de décision",
                "Amélioration du jeu préflop et postflop",
                "Suivi entre les sessions"
              ]}
            />
            
            <CoachingCard 
              title="Pack Performance"
              price={500}
              hourlyRate={50}
              duration={10}
              features={[
                "Approche avancée GTO et exploitante",
                "Accompagnement personnalisé",
                "Accès à des ressources exclusives"
              ]}
            />
          </motion.div>
        </div>
      </section>

      {/* Produits et offres en défilement */}
      <section className="py-20 bg-poker-dark">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="card hover-lift overflow-hidden h-full flex flex-col">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1511193311914-0346f16efe90?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" 
                  alt="Analyse GTO pour Débutants" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-poker-dark text-white text-xs font-bold px-2 py-1 rounded">
                  E-books
                </div>
                <div className="absolute top-4 right-4 bg-poker-gold text-poker-black text-xs font-bold px-2 py-1 rounded">
                  DIGITAL
                </div>
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-lg font-bold mb-2">Analyse GTO pour Débutants</h3>
                <div className="flex justify-between items-center mt-auto">
                  <span className="text-xl font-bold text-poker-white">19.99€</span>
                  <button className="bg-poker-red text-white p-2 rounded-full hover:bg-red-700 transition-colors">
                    <ShoppingCart size={18} />
                  </button>
                </div>
              </div>
            </div>
            
            <div className="card hover-lift overflow-hidden h-full flex flex-col">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1606166325695-ce8fe5e9a2d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" 
                  alt="Cours Particulier - 1h" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-poker-dark text-white text-xs font-bold px-2 py-1 rounded">
                  Coaching
                </div>
                <div className="absolute top-4 right-4 bg-poker-gold text-poker-black text-xs font-bold px-2 py-1 rounded">
                  DIGITAL
                </div>
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-lg font-bold mb-2">Cours Particulier - 1h</h3>
                <div className="flex justify-between items-center mt-auto">
                  <span className="text-xl font-bold text-poker-white">60.00€</span>
                  <button className="bg-poker-red text-white p-2 rounded-full hover:bg-red-700 transition-colors">
                    <ShoppingCart size={18} />
                  </button>
                </div>
              </div>
            </div>
            
            <ProductCard 
              id="1"
              title="Guide Complet du Cash Game"
              price={29.99}
              image="https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
              category="E-books"
              isDigital={true}
            />
            
            <ProductCard 
              id="2"
              title="Masterclass MTT Avancée"
              price={49.99}
              image="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
              category="Vidéos"
              isDigital={true}
            />
            
            <AffiliateCard 
              title="Winamax"
              logo="https://images.unsplash.com/photo-1606166325695-ce8fe5e9a2d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
              description="Le leader français du poker en ligne avec des tournois exclusifs et une communauté active."
              benefits={[
                "Bonus de bienvenue de 500€",
                "Tournois Expresso avec des jackpots jusqu'à 1 million d'euros",
                "Séries de tournois exclusives avec des garanties importantes"
              ]}
              link="https://www.winamax.fr"
              code="PROCOACH"
            />
            
            <AffiliateCard 
              title="GGPoker"
              logo="https://images.unsplash.com/photo-1522542550221-31fd19575a2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
              description="Réseau international en pleine expansion avec des fonctionnalités innovantes et des tournois à gros prize pools."
              benefits={[
                "100% jusqu'à 600$ sur votre premier dépôt",
                "Accès au GG Masters et aux WSOP Online",
                "Outils d'analyse intégrés pour améliorer votre jeu"
              ]}
              link="https://www.ggpoker.com"
              code="POKERCOACH"
            />
            
            <AffiliateCard 
              title="PokerStars"
              logo="https://images.unsplash.com/photo-1559588501-59a118c47e67?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
              description="Le plus grand site de poker en ligne avec des tournois garantis et des tables cash game 24/7."
              benefits={[
                "100% jusqu'à 500€ sur votre premier dépôt",
                "Accès à des tournois exclusifs pour les nouveaux joueurs",
                "Application mobile performante pour jouer partout"
              ]}
              link="https://www.pokerstars.fr"
              code="COACHPRO100"
            />
            
            <AffiliateCard 
              title="PokerTracker 4"
              logo="https://images.unsplash.com/photo-1581351721010-8cf859cb14a4?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
              description="Le logiciel d'analyse de poker le plus complet pour améliorer votre jeu et traquer vos performances."
              benefits={[
                "15% de réduction sur l'achat de la licence",
                "Accès à toutes les fonctionnalités d'analyse",
                "Support technique prioritaire"
              ]}
              link="https://www.pokertracker.com"
              code="COACHPT15"
            />
            
            <ProductCard 
              id="3"
              title="Pack de Jetons Premium"
              price={79.99}
              image="https://images.unsplash.com/photo-1606167668584-78701c57f13d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
              category="Équipement"
              isDigital={false}
            />
          </div>
          
          <div className="mt-12 text-center">
            <Link to="/deals" className="btn-primary inline-flex items-center">
              <ShoppingCart size={20} className="mr-2" />
              Découvrir toutes nos offres
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-card-pattern bg-cover bg-center relative">
        <div className="absolute inset-0 bg-poker-black bg-opacity-80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Prêt à passer au niveau supérieur ?</h2>
            <p className="text-xl text-gray-300 mb-8">
              Réservez dès maintenant votre session de coaching personnalisée et transformez votre jeu de poker.
            </p>
            <Link to="/booking" className="btn-primary text-lg px-8 py-4">
              Réserver maintenant
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;