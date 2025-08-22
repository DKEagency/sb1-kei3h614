import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

const Faq: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [openItems, setOpenItems] = useState<number[]>([]);

  // Sample FAQ data
  const faqItems: FaqItem[] = [
    {
      question: "Quel niveau faut-il avoir pour bénéficier d'un coaching ?",
      answer: "Le coaching s'adapte à tous les niveaux, du débutant au joueur confirmé. L'important est d'avoir une réelle motivation pour progresser. Le contenu sera adapté en fonction de votre expérience et de vos objectifs.",
      category: "Coaching"
    },
    {
      question: "Comment se déroulent les sessions de coaching ?",
      answer: "Les sessions se déroulent en visioconférence (Zoom, Discord ou Skype) avec partage d'écran. Nous utiliserons des outils d'analyse comme PokerTracker, HoldemManager ou des solveurs selon vos besoins. Vous recevrez un enregistrement de la session pour pouvoir la revoir.",
      category: "Coaching"
    },
    {
      question: "Quels formats de jeu sont couverts par le coaching ?",
      answer: "Je propose du coaching pour le cash game (NL Hold'em et PLO), les tournois MTT et les Sit & Go. Que vous jouiez en ligne ou en live, les concepts stratégiques abordés seront applicables à votre environnement de jeu.",
      category: "Coaching"
    },
    {
      question: "Comment réserver et payer une session ?",
      answer: "La réservation se fait directement sur le site via la page de réservation. Vous pouvez choisir un créneau disponible dans le calendrier et procéder au paiement sécurisé par carte bancaire, PayPal ou virement. Une confirmation vous sera envoyée par email.",
      category: "Réservation"
    },
    {
      question: "Puis-je annuler ou reporter ma réservation ?",
      answer: "Oui, vous pouvez annuler ou reporter jusqu'à 24h avant la session sans frais. Passé ce délai, la session sera décomptée de votre forfait.",
      category: "Réservation"
    },
    {
      question: "Comment sont réparties les heures de coaching pour les packs de plusieurs heures ?",
      answer: "Pour les packs de plusieurs heures, nous définissons ensemble le rythme qui vous convient le mieux. Généralement, des sessions de 1 à 2 heures sont recommandées pour une meilleure assimilation.",
      category: "Coaching"
    },
    {
      question: "Quels outils dois-je avoir pour le coaching ?",
      answer: "Un ordinateur avec une connexion internet stable est indispensable. Pour le reste, cela dépend de vos besoins : si vous jouez en ligne, avoir un tracker (PokerTracker, HoldemManager) est recommandé mais pas obligatoire. Je peux vous guider dans l'installation et l'utilisation de ces outils.",
      category: "Technique"
    },
    {
      question: "Proposez-vous des formules pour les clubs de poker ou les groupes ?",
      answer: "Oui, je propose des formules spéciales pour les clubs de poker ou les groupes d'amis. Contactez-moi directement pour discuter de vos besoins et obtenir un devis personnalisé.",
      category: "Coaching"
    },
    {
      question: "Comment sont livrés les produits digitaux après achat ?",
      answer: "Les produits digitaux (e-books, vidéos, etc.) sont livrés instantanément par email après confirmation de votre paiement. Vous recevrez un lien de téléchargement sécurisé valable pendant 30 jours.",
      category: "Boutique"
    },
    {
      question: "Quel est le délai de livraison pour les produits physiques ?",
      answer: "Les produits physiques sont expédiés sous 2-3 jours ouvrés. Le délai de livraison dépend de votre localisation, généralement entre 3 et 7 jours ouvrés pour la France métropolitaine.",
      category: "Boutique"
    },
    {
      question: "Proposez-vous des garanties sur vos produits ?",
      answer: "Oui, tous les produits bénéficient d'une garantie satisfaction de 14 jours. Si vous n'êtes pas satisfait, vous pouvez demander un remboursement intégral sans justification.",
      category: "Boutique"
    },
    {
      question: "Quelles méthodes de paiement acceptez-vous ?",
      answer: "J'accepte les paiements par carte bancaire (Visa, Mastercard), PayPal, et virement bancaire. Toutes les transactions sont sécurisées.",
      category: "Paiement"
    },
    {
      question: "Est-il possible d'obtenir une facture pour mes sessions de coaching ?",
      answer: "Oui, une facture détaillée vous sera automatiquement envoyée par email après chaque paiement. Si vous avez besoin d'une facture spécifique pour votre entreprise, n'hésitez pas à me le préciser.",
      category: "Paiement"
    },
    {
      question: "Quelle est votre politique de confidentialité ?",
      answer: "Je m'engage à respecter strictement la confidentialité de vos données personnelles et de nos échanges. Aucune information ne sera partagée avec des tiers sans votre consentement explicite.",
      category: "Général"
    },
    {
      question: "Puis-je partager les ressources du coaching avec d'autres personnes ?",
      answer: "Les ressources fournies lors du coaching sont destinées à un usage personnel uniquement. Le partage ou la revente de ces contenus n'est pas autorisé sans mon accord préalable.",
      category: "Général"
    }
  ];

  // Get unique categories
  const categories = ['Tous', ...new Set(faqItems.map(item => item.category))];

  // Filter FAQ items based on search term and active category
  const filteredFaqItems = faqItems.filter(item => {
    const matchesSearch = item.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'Tous' || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  // Toggle FAQ item open/close
  const toggleItem = (index: number) => {
    if (openItems.includes(index)) {
      setOpenItems(openItems.filter(item => item !== index));
    } else {
      setOpenItems([...openItems, index]);
    }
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Foire Aux Questions</h1>
            <p className="text-xl text-gray-300 mb-8">
              Retrouvez les réponses aux questions les plus fréquemment posées sur mes services de coaching poker et mes produits.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 bg-poker-black">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="relative mb-8">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={20} className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Rechercher une question..."
                className="w-full pl-10 pr-4 py-3 bg-poker-dark text-white rounded-md focus:outline-none focus:ring-2 focus:ring-poker-red"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-4 py-2 rounded-md text-sm font-medium ${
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

      {/* FAQ Items Section */}
      <section className="py-12 bg-poker-black">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {filteredFaqItems.length > 0 ? (
              <div className="space-y-4">
                {filteredFaqItems.map((item, index) => (
                  <div key={index} className="card overflow-hidden">
                    <button
                      className="w-full p-6 text-left flex justify-between items-center focus:outline-none"
                      onClick={() => toggleItem(index)}
                    >
                      <h3 className="text-xl font-bold pr-8">{item.question}</h3>
                      {openItems.includes(index) ? (
                        <ChevronUp size={24} className="text-poker-red flex-shrink-0" />
                      ) : (
                        <ChevronDown size={24} className="text-poker-red flex-shrink-0" />
                      )}
                    </button>
                    {openItems.includes(index) && (
                      <div className="px-6 pb-6">
                        <div className="border-t border-poker-gray pt-4">
                          <p className="text-gray-300">{item.answer}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-xl text-gray-400">Aucune question ne correspond à votre recherche.</p>
                <button 
                  className="mt-4 btn-secondary"
                  onClick={() => {
                    setSearchTerm('');
                    setActiveCategory('Tous');
                  }}
                >
                  Réinitialiser les filtres
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-poker-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Vous n'avez pas trouvé votre réponse ?</h2>
            <p className="text-xl text-gray-300 mb-8">
              N'hésitez pas à me contacter directement pour toute question supplémentaire.
              Je vous répondrai dans les plus brefs délais.
            </p>
            <Link to="/contact" className="btn-primary">
              Me contacter
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Faq;