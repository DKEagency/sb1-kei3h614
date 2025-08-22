import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import TestimonialCard from '../components/TestimonialCard';

const Testimonials: React.FC = () => {
  // Données de témoignages plus complètes
  const testimonials = [
    {
      name: "Thomas D.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80",
      rating: 5,
      text: "Après seulement 5 heures de coaching, j'ai complètement transformé mon approche du jeu. Les résultats sont impressionnants, je suis passé de break-even à winner régulier en NL200. La méthodologie est claire et les conseils sont directement applicables.",
      date: "15 mars 2025",
      game: "Cash Game NL200",
      improvement: "ROI +8% sur 3 mois"
    },
    {
      name: "Julie M.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80",
      rating: 5,
      text: "Le coaching m'a permis de comprendre mes erreurs et d'optimiser ma stratégie. J'ai gagné mon premier tournoi majeur un mois après notre dernière session! L'approche pédagogique est exceptionnelle, même les concepts complexes deviennent accessibles.",
      date: "2 avril 2025",
      game: "Tournois MTT",
      improvement: "1ère place dans un tournoi à 500€"
    },
    {
      name: "Alexandre P.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80",
      rating: 4,
      text: "Approche pédagogique exceptionnelle. Les concepts GTO sont expliqués de manière claire et accessible. Je recommande vivement pour tous les joueurs qui veulent franchir un cap. Le suivi entre les sessions est également très apprécié.",
      date: "18 février 2025",
      game: "Cash Game PLO",
      improvement: "Progression de NL50 à NL200"
    },
    {
      name: "Sophie L.",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80",
      rating: 5,
      text: "Débutante il y a 6 mois, j'ai rapidement progressé grâce aux conseils personnalisés. La pédagogie est adaptée à chaque niveau et les exercices pratiques m'ont permis d'assimiler rapidement les concepts fondamentaux du poker.",
      date: "5 mars 2025",
      game: "Tournois Sit & Go",
      improvement: "De débutante à joueuse intermédiaire en 6 mois"
    },
    {
      name: "Maxime T.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80",
      rating: 5,
      text: "Le Pack Performance a complètement transformé mon jeu. L'analyse détaillée de mes sessions et l'utilisation des outils GTO m'ont permis de comprendre mes erreurs et d'optimiser chaque décision. Résultat : mon bankroll a doublé en 3 mois !",
      date: "22 février 2025",
      game: "Cash Game NL500",
      improvement: "Bankroll x2 en 3 mois"
    },
    {
      name: "Camille R.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80",
      rating: 4,
      text: "J'ai particulièrement apprécié l'approche sur la gestion du tilt et le mental game. Au-delà de la technique, c'est toute mon attitude à la table qui a changé, me permettant de prendre des décisions plus rationnelles dans les moments difficiles.",
      date: "10 janvier 2025",
      game: "Tournois MTT",
      improvement: "Meilleure gestion émotionnelle"
    },
    {
      name: "Nicolas B.",
      avatar: "https://images.unsplash.com/photo-1552058544-f2b08422138a?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80",
      rating: 5,
      text: "Après des années de stagnation, le coaching m'a permis de franchir un cap décisif. L'analyse de mes ranges et l'optimisation de mes décisions postflop ont complètement transformé mon jeu. Je ne peux que recommander !",
      date: "5 janvier 2025",
      game: "Cash Game NL200",
      improvement: "Passage de break-even à 5BB/100 sur 50k mains"
    },
    {
      name: "Élodie M.",
      avatar: "https://images.unsplash.com/photo-1491349174775-aaafddd81942?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80",
      rating: 5,
      text: "Le coaching en groupe a été une expérience enrichissante. Pouvoir échanger avec d'autres joueurs tout en bénéficiant des conseils d'un pro a accéléré ma progression. L'ambiance est bienveillante et les sessions sont toujours productives.",
      date: "15 décembre 2024",
      game: "Tournois MTT",
      improvement: "ITM rate +15%"
    },
    {
      name: "Antoine D.",
      avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80",
      rating: 4,
      text: "Le travail sur les ranges préflop et les stratégies 3-bet/4-bet a été particulièrement utile. J'ai maintenant une approche beaucoup plus structurée et moins de spots difficiles postflop. Merci pour cette nouvelle vision du jeu !",
      date: "2 décembre 2024",
      game: "Cash Game NL100",
      improvement: "Winrate doublé en 2 mois"
    }
  ];

  // Témoignages mis en avant
  const featuredTestimonials = testimonials.slice(0, 3);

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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Témoignages</h1>
            <p className="text-xl text-gray-300 mb-8">
              Découvrez ce que mes élèves disent de leur expérience de coaching et des résultats qu'ils ont obtenus.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Testimonials Section */}
      <section className="py-20 bg-poker-black">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-16">Témoignages à la une</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredTestimonials.map((testimonial, index) => (
              <TestimonialCard 
                key={index}
                name={testimonial.name}
                avatar={testimonial.avatar}
                rating={testimonial.rating}
                text={testimonial.text}
                date={testimonial.date}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Success Story */}
      <section className="py-20 bg-poker-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-title text-center mb-16">Histoire de réussite</h2>
            
            <div className="card p-8 relative">
              <div className="absolute top-6 right-6 text-poker-red opacity-20">
                <Quote size={80} />
              </div>
              
              <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                <div className="w-32 h-32 rounded-full overflow-hidden flex-shrink-0">
                  <img 
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80" 
                    alt="Thomas D." 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-grow">
                  <div className="flex items-center mb-4">
                    <h3 className="text-2xl font-bold mr-4">Thomas D.</h3>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={18} 
                          className="text-poker-gold fill-current" 
                        />
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-3 mb-4">
                    <span className="bg-poker-red/10 text-poker-red px-3 py-1 rounded-full text-sm font-medium">
                      Cash Game NL200
                    </span>
                    <span className="bg-poker-gold/10 text-poker-gold px-3 py-1 rounded-full text-sm font-medium">
                      ROI +8% sur 3 mois
                    </span>
                    <span className="bg-poker-gray/30 text-gray-300 px-3 py-1 rounded-full text-sm font-medium">
                      Pack Stratégie
                    </span>
                  </div>
                  
                  <blockquote className="text-gray-300 mb-6 italic">
                    "Après des années de stagnation en NL100, j'ai décidé de franchir le pas et d'investir dans un coaching professionnel. Dès la première session, j'ai compris que mon approche du jeu était trop passive et manquait de structure.
                    <br /><br />
                    Au fil des sessions, nous avons travaillé sur mes ranges préflop, optimisé mes lignes postflop et développé une approche plus agressive mais contrôlée. Les exercices pratiques et l'analyse de mes sessions m'ont permis d'identifier et corriger rapidement mes erreurs.
                    <br /><br />
                    Résultat : en seulement 3 mois, je suis passé de break-even à un ROI stable de +8% sur plus de 50 000 mains en NL200. Au-delà des résultats financiers, c'est toute ma confiance et mon plaisir de jouer qui ont été transformés."
                  </blockquote>
                  
                  <p className="text-gray-400 text-sm">15 mars 2025</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-poker-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Prêt à transformer votre jeu ?</h2>
            <p className="text-xl text-gray-300 mb-8">
              Rejoignez mes élèves satisfaits et commencez votre progression dès maintenant avec un coaching personnalisé.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <a href="/booking" className="btn-primary">
                Réserver une session
              </a>
              <a href="/contact" className="btn-secondary">
                Me contacter
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;