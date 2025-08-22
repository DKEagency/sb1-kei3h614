import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle, Award, TrendingUp, Clock } from 'lucide-react';
import CoachingCard from '../components/CoachingCard';

const Coaching: React.FC = () => {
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Coaching Poker Personnalisé</h1>
            <p className="text-xl text-gray-300 mb-8">
              Transformez votre jeu avec un coaching sur mesure adapté à votre niveau et vos objectifs. 
              Progressez rapidement grâce à des méthodes éprouvées et un suivi personnalisé.
            </p>
            <Link to="/booking" className="btn-primary">
              Réserver maintenant
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-20 bg-poker-black">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ma méthode de coaching</h2>
            <p className="text-xl text-gray-400">
              Une approche structurée et personnalisée pour vous aider à atteindre vos objectifs poker, 
              quel que soit votre niveau actuel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card p-6 hover-lift">
              <div className="w-16 h-16 bg-poker-red/10 rounded-full flex items-center justify-center mb-6">
                <CheckCircle size={32} className="text-poker-red" />
              </div>
              <h3 className="text-xl font-bold mb-3">Diagnostic</h3>
              <p className="text-gray-400">
                Analyse complète de votre jeu actuel, identification des fuites et des points forts pour établir un plan d'action personnalisé.
              </p>
            </div>
            
            <div className="card p-6 hover-lift">
              <div className="w-16 h-16 bg-poker-red/10 rounded-full flex items-center justify-center mb-6">
                <Award size={32} className="text-poker-red" />
              </div>
              <h3 className="text-xl font-bold mb-3">Stratégie</h3>
              <p className="text-gray-400">
                Développement d'une stratégie adaptée à votre style de jeu, intégrant les concepts GTO et exploitants pour maximiser votre edge.
              </p>
            </div>
            
            <div className="card p-6 hover-lift">
              <div className="w-16 h-16 bg-poker-red/10 rounded-full flex items-center justify-center mb-6">
                <TrendingUp size={32} className="text-poker-red" />
              </div>
              <h3 className="text-xl font-bold mb-3">Progression</h3>
              <p className="text-gray-400">
                Suivi régulier de vos performances, ajustements stratégiques et accompagnement pour une amélioration continue.
              </p>
            </div>
            
            <div className="card p-6 hover-lift">
              <div className="w-16 h-16 bg-poker-red/10 rounded-full flex items-center justify-center mb-6">
                <Clock size={32} className="text-poker-red" />
              </div>
              <h3 className="text-xl font-bold mb-3">Autonomie</h3>
              <p className="text-gray-400">
                Acquisition des outils et méthodes pour continuer à progresser de manière autonome et adapter votre jeu à l'évolution des tendances.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Coaching Packages Section */}
      <section className="py-20 bg-poker-dark">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-16">Offres de Coaching</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <CoachingCard 
              title="Pack Express"
              price={60}
              duration={1}
              features={[
                "Analyse d'une session ou d'une main spécifique",
                "Résolution d'un problème technique ou stratégique",
                "Conseils rapides sur un point précis",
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
                "Gestion de bankroll et adaptation aux adversaires",
                "Suivi entre les sessions et support par message"
              ]}
              isPopular={true}
            />
            
            <CoachingCard 
              title="Pack Performance"
              price={500}
              hourlyRate={50}
              duration={10}
              features={[
                "Approche avancée avec analyse GTO et exploitante",
                "Stratégies en cash game et tournois",
                "Accompagnement personnalisé avec review régulière",
                "Accès à des ressources exclusives et exercices"
              ]}
            />
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-gray-400 mb-6">
              Besoin d'une offre sur mesure ? N'hésitez pas à me contacter pour discuter de vos besoins spécifiques.
            </p>
            <Link to="/contact" className="btn-secondary">
              Me contacter
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-card-pattern bg-cover bg-center relative">
        <div className="absolute inset-0 bg-poker-black bg-opacity-80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Prêt à transformer votre jeu ?</h2>
            <p className="text-xl text-gray-300 mb-8">
              Réservez dès maintenant votre session de coaching personnalisée et franchissez un cap dans votre progression au poker.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/booking" className="btn-primary text-lg px-8 py-4">
                Réserver maintenant
              </Link>
              <Link to="/contact" className="btn-secondary text-lg px-8 py-4">
                Me contacter
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Coaching;