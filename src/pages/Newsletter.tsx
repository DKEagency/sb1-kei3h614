import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Bell, Gift, BookOpen, Video, Check } from 'lucide-react';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would normally send the data to your backend
    setSubscribed(true);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-card-pattern bg-cover bg-center">
        <div className="absolute inset-0 bg-poker-black bg-opacity-80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Newsletter Poker</h1>
            <p className="text-xl text-gray-300 mb-8">
              Inscrivez-vous pour recevoir des conseils exclusifs, des analyses de mains,
              et des offres spéciales directement dans votre boîte mail.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Newsletter Benefits Section */}
      <section className="py-20 bg-poker-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Pourquoi s'inscrire ?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="card p-6 hover-lift">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-poker-red/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <BookOpen size={24} className="text-poker-red" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Stratégies exclusives</h3>
                    <p className="text-gray-400">
                      Recevez des analyses de mains, des conseils stratégiques et des techniques avancées que je ne partage nulle part ailleurs.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="card p-6 hover-lift">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-poker-red/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <Gift size={24} className="text-poker-red" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Offres spéciales</h3>
                    <p className="text-gray-400">
                      Bénéficiez de réductions exclusives sur mes services de coaching et mes produits, réservées uniquement aux abonnés.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="card p-6 hover-lift">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-poker-red/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <Bell size={24} className="text-poker-red" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Actualités poker</h3>
                    <p className="text-gray-400">
                      Restez informé des dernières tendances, événements et évolutions du monde du poker, avec mon analyse personnelle.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="card p-6 hover-lift">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-poker-red/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <Video size={24} className="text-poker-red" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Contenu en avant-première</h3>
                    <p className="text-gray-400">
                      Accédez à mes nouveaux articles et vidéos avant tout le monde, et bénéficiez de contenus exclusifs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subscription Form Section */}
      <section className="py-20 bg-poker-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="card p-8">
              <h2 className="text-2xl font-bold mb-6 text-center">Rejoignez la communauté PokerCoachPro</h2>
              
              {!subscribed ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <input 
                      type="email" 
                      placeholder="Votre email" 
                      className="flex-grow px-4 py-3 bg-poker-gray text-white rounded-md focus:outline-none focus:ring-2 focus:ring-poker-red"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                    <button type="submit" className="btn-primary whitespace-nowrap">
                      S'inscrire
                    </button>
                  </div>
                  
                  <p className="text-gray-400 text-sm text-center">
                    Nous respectons votre vie privée. Vos informations ne seront jamais partagées avec des tiers.
                  </p>
                </form>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-poker-red/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check size={32} className="text-poker-red" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Merci pour votre inscription !</h3>
                  <p className="text-gray-300 mb-6">
                    Votre inscription à la newsletter a bien été prise en compte. Vous recevrez bientôt un email de confirmation.
                  </p>
                  <p className="text-gray-400">
                    N'oubliez pas de vérifier votre dossier de spam si vous ne recevez pas notre email dans les prochaines minutes.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-poker-black">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Ce qu'en disent nos abonnés</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="card p-6">
              <p className="text-gray-300 mb-6">
                "La newsletter de PokerCoachPro est la seule que j'ouvre systématiquement. Les analyses de mains sont toujours pertinentes et m'ont permis de progresser rapidement."
              </p>
              <div className="flex items-center">
                <img 
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80" 
                  alt="Thomas D." 
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-bold">Thomas D.</h4>
                  <p className="text-sm text-gray-400">Abonné depuis 6 mois</p>
                </div>
              </div>
            </div>
            
            <div className="card p-6">
              <p className="text-gray-300 mb-6">
                "Grâce aux conseils exclusifs de la newsletter, j'ai pu identifier et corriger plusieurs fuites dans mon jeu. Les offres spéciales sont un vrai plus !"
              </p>
              <div className="flex items-center">
                <img 
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80" 
                  alt="Julie M." 
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-bold">Julie M.</h4>
                  <p className="text-sm text-gray-400">Abonnée depuis 1 an</p>
                </div>
              </div>
            </div>
            
            <div className="card p-6">
              <p className="text-gray-300 mb-6">
                "Le contenu est toujours de qualité et adapté à mon niveau. J'apprécie particulièrement les analyses des dernières tendances du poker en ligne."
              </p>
              <div className="flex items-center">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80" 
                  alt="Alexandre P." 
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-bold">Alexandre P.</h4>
                  <p className="text-sm text-gray-400">Abonné depuis 8 mois</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Newsletter;