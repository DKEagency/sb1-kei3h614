import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, Phone, MapPin, Clock, Send } from 'lucide-react';

const Contact: React.FC = () => {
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact</h1>
            <p className="text-xl text-gray-300 mb-8">
              Une question, une demande spécifique ou besoin d'informations complémentaires ?
              N'hésitez pas à me contacter, je vous répondrai dans les plus brefs délais.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-poker-black">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl font-bold mb-6">Envoyez-moi un message</h2>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-400 mb-2">Prénom</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-3 bg-poker-dark text-white rounded-md focus:outline-none focus:ring-2 focus:ring-poker-red"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-gray-400 mb-2">Nom</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-3 bg-poker-dark text-white rounded-md focus:outline-none focus:ring-2 focus:ring-poker-red"
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-gray-400 mb-2">Email</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail size={18} className="text-gray-400" />
                      </div>
                      <input 
                        type="email" 
                        className="w-full pl-10 px-4 py-3 bg-poker-dark text-white rounded-md focus:outline-none focus:ring-2 focus:ring-poker-red"
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-gray-400 mb-2">Sujet</label>
                    <select className="w-full px-4 py-3 bg-poker-dark text-white rounded-md focus:outline-none focus:ring-2 focus:ring-poker-red">
                      <option value="coaching">Demande de coaching</option>
                      <option value="partnership">Proposition de partenariat</option>
                      <option value="question">Question générale</option>
                      <option value="other">Autre</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-gray-400 mb-2">Message</label>
                    <div className="relative">
                      <div className="absolute top-3 left-3 pointer-events-none">
                        <MessageSquare size={18} className="text-gray-400" />
                      </div>
                      <textarea 
                        rows={6}
                        className="w-full pl-10 px-4 py-3 bg-poker-dark text-white rounded-md focus:outline-none focus:ring-2 focus:ring-poker-red"
                        required
                      ></textarea>
                    </div>
                  </div>
                  
                  <div>
                    <button type="submit" className="btn-primary flex items-center justify-center w-full">
                      <Send size={18} className="mr-2" />
                      Envoyer le message
                    </button>
                  </div>
                </form>
              </div>
              
              <div>
                <h2 className="text-2xl font-bold mb-6">Informations de contact</h2>
                <div className="space-y-6">
                  <div className="card p-6">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-poker-red/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <Mail size={24} className="text-poker-red" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold mb-1">Email</h3>
                        <p className="text-gray-400 mb-2">Pour toute demande de coaching ou question</p>
                        <a href="mailto:contact@pokercoachpro.fr" className="text-poker-red hover:underline">
                          contact@pokercoachpro.fr
                        </a>
                      </div>
                    </div>
                  </div>
                  
                  <div className="card p-6">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-poker-red/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <Phone size={24} className="text-poker-red" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold mb-1">Téléphone</h3>
                        <p className="text-gray-400 mb-2">Disponible du lundi au vendredi</p>
                        <a href="tel:+33612345678" className="text-poker-red hover:underline">
                          +33 6 12 34 56 78
                        </a>
                      </div>
                    </div>
                  </div>
                  
                  <div className="card p-6">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-poker-red/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <Clock size={24} className="text-poker-red" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold mb-1">Horaires</h3>
                        <p className="text-gray-400 mb-1">Lundi - Vendredi: 10h - 19h</p>
                        <p className="text-gray-400">Samedi: 10h - 14h</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="card p-6">
                    <div className="flex items-start">
                      <div className="w-12 h-12 bg-poker-red/10 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                        <MapPin size={24} className="text-poker-red" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold mb-1">Localisation</h3>
                        <p className="text-gray-400 mb-2">Coaching en ligne ou en présentiel</p>
                        <p className="text-gray-400">Paris, France</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-poker-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">Questions fréquentes</h2>
            
            <div className="space-y-6">
              <div className="card p-6">
                <h3 className="text-xl font-bold mb-2">Quel est le délai de réponse ?</h3>
                <p className="text-gray-400">
                  Je m'engage à répondre à toutes les demandes dans un délai de 24 à 48 heures ouvrées.
                  Pour les demandes urgentes, n'hésitez pas à me contacter par téléphone.
                </p>
              </div>
              
              <div className="card p-6">
                <h3 className="text-xl font-bold mb-2">Comment se déroule une session de coaching ?</h3>
                <p className="text-gray-400">
                  Les sessions se déroulent en visioconférence (Zoom, Discord ou Skype) avec partage d'écran.
                  Pour plus d'informations, consultez la page Coaching ou contactez-moi directement.
                </p>
              </div>
              
              <div className="card p-6">
                <h3 className="text-xl font-bold mb-2">Proposez-vous des formules personnalisées ?</h3>
                <p className="text-gray-400">
                  Oui, je propose des formules sur mesure adaptées à vos besoins spécifiques.
                  N'hésitez pas à me contacter pour discuter de vos objectifs et établir un plan de coaching personnalisé.
                </p>
              </div>
            </div>
            
            <div className="mt-8 text-center">
              <p className="text-gray-400 mb-4">
                Vous avez d'autres questions ? Consultez notre FAQ complète ou contactez-nous directement.
              </p>
              <a href="/faq" className="btn-secondary">
                Voir la FAQ complète
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;