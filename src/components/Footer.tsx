import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Twitch, Linkedin } from 'lucide-react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-poker-dark pt-12 pb-6 border-t border-poker-gray">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center mb-4">
              <Logo className="h-8 w-auto" />
              <span className="ml-2 text-xl font-bold text-poker-white">PokerCoach<span className="text-poker-red">Pro</span></span>
            </div>
            <p className="text-gray-400 mb-4">
              Développez votre edge et domptez les tables avec un coaching poker professionnel personnalisé.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-poker-red transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-poker-red transition-colors">
                <Twitter size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-poker-red transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-poker-red transition-colors">
                <Youtube size={20} />
              </a>
              <a href="https://twitch.tv" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-poker-red transition-colors">
                <Twitch size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-poker-red transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="https://snapchat.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-poker-red transition-colors">
                <img 
                  src="https://cdn.jsdelivr.net/npm/simple-icons@v8/icons/snapchat.svg" 
                  alt="Snapchat" 
                  width="20" 
                  height="20" 
                  className="invert opacity-70 hover:opacity-100 transition-opacity"
                />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-poker-red transition-colors">
                <img 
                  src="https://cdn.jsdelivr.net/npm/simple-icons@v8/icons/tiktok.svg" 
                  alt="TikTok" 
                  width="20" 
                  height="20" 
                  className="invert opacity-70 hover:opacity-100 transition-opacity"
                />
              </a>
            </div>
          </div>
          
          {/* Reste du composant inchangé */}
          <div>
            <h3 className="text-lg font-bold text-poker-white mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-poker-red transition-colors">Accueil</Link></li>
              <li><Link to="/coaching" className="text-gray-400 hover:text-poker-red transition-colors">Coaching</Link></li>
              <li><Link to="/vlog" className="text-gray-400 hover:text-poker-red transition-colors">Vlog</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-poker-red transition-colors">Blog</Link></li>
              <li><Link to="/deals" className="text-gray-400 hover:text-poker-red transition-colors">Bons Plans</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold text-poker-white mb-4">Informations</h3>
            <ul className="space-y-2">
              <li><Link to="/faq" className="text-gray-400 hover:text-poker-red transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-poker-red transition-colors">Contact</Link></li>
              <li><Link to="/booking" className="text-gray-400 hover:text-poker-red transition-colors">Réservation</Link></li>
              <li><Link to="/newsletter" className="text-gray-400 hover:text-poker-red transition-colors">Newsletter</Link></li>
              <li><Link to="/testimonials" className="text-gray-400 hover:text-poker-red transition-colors">Témoignages</Link></li>
              <li><Link to="/legal" className="text-gray-400 hover:text-poker-red transition-colors">Mentions légales</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold text-poker-white mb-4">Newsletter</h3>
            <p className="text-gray-400 mb-4">Inscrivez-vous pour recevoir des conseils exclusifs et des offres spéciales.</p>
            <form className="space-y-2">
              <input 
                type="email" 
                placeholder="Votre email" 
                className="w-full px-4 py-2 bg-poker-gray text-white rounded-md focus:outline-none focus:ring-2 focus:ring-poker-red"
                required
              />
              <button type="submit" className="w-full btn-primary">S'inscrire</button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-poker-gray pt-6 text-center text-gray-400 text-sm">
          <p>
            &copy; {new Date().getFullYear()} PokerCoachPro. Tous droits réservés.{' '}
            <span className="ml-2">
              Made by <a 
                href="https://dkeagency.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-poker-red hover:text-poker-red/80 transition-colors duration-300"
              >
                DKE Agency
              </a>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;