import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import BlogCard from '../components/BlogCard';
import { Facebook, Instagram, Twitter, Youtube, Linkedin, Twitch, Download, ExternalLink, Mail, Check } from 'lucide-react';

const Blog: React.FC = () => {
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [email, setEmail] = useState('');
  const [downloadUrl, setDownloadUrl] = useState('');
  const [downloadType, setDownloadType] = useState<'resource' | 'image'>('resource');

  // Fonction pour gérer le téléchargement après inscription
  const handleDownload = (resourceUrl: string, type: 'resource' | 'image' = 'resource') => {
    setDownloadUrl(resourceUrl);
    setDownloadType(type);
    setShowEmailForm(true);
  };

  // Fonction pour gérer la soumission de l'email
  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ici, vous enverriez normalement l'email à votre backend
    setEmailSubmitted(true);
    // Simuler un délai avant de rediriger vers le téléchargement
    setTimeout(() => {
      setShowEmailForm(false);
      setEmailSubmitted(false);
      // Ici, vous pourriez rediriger vers le téléchargement réel
      window.open(downloadUrl, '_blank');
    }, 2000);
  };

  // Exposer la fonction handleDownload au niveau global pour les boutons dans le contenu HTML
  useEffect(() => {
    window.handleDownload = handleDownload;
  }, []);

  // Sample blog data - réduit à 3 articles spécifiques
  const articles = [
    // ... (contenu des articles inchangé)
  ];

  // Réseaux sociaux
  const socialNetworks = [
    { 
      name: 'Snapchat', 
      icon: (
        <img 
          src="https://cdn.jsdelivr.net/npm/simple-icons@v8/icons/snapchat.svg" 
          alt="Snapchat" 
          width="24" 
          height="24" 
          className="invert opacity-70 hover:opacity-100 transition-opacity"
        />
      ), 
      url: 'https://snapchat.com' 
    },
    { 
      name: 'TikTok', 
      icon: (
        <img 
          src="https://cdn.jsdelivr.net/npm/simple-icons@v8/icons/tiktok.svg" 
          alt="TikTok" 
          width="24" 
          height="24" 
          className="invert opacity-70 hover:opacity-100 transition-opacity"
        />
      ), 
      url: 'https://tiktok.com' 
    },
    { name: 'Instagram', icon: <Instagram size={24} className="opacity-70 hover:opacity-100 transition-opacity" />, url: 'https://instagram.com' },
    { name: 'YouTube', icon: <Youtube size={24} className="opacity-70 hover:opacity-100 transition-opacity" />, url: 'https://youtube.com' },
    { name: 'X', icon: <Twitter size={24} className="opacity-70 hover:opacity-100 transition-opacity" />, url: 'https://x.com' },
    { name: 'LinkedIn', icon: <Linkedin size={24} className="opacity-70 hover:opacity-100 transition-opacity" />, url: 'https://linkedin.com' },
    { name: 'Facebook', icon: <Facebook size={24} className="opacity-70 hover:opacity-100 transition-opacity" />, url: 'https://facebook.com' },
    { name: 'Twitch', icon: <Twitch size={24} className="opacity-70 hover:opacity-100 transition-opacity" />, url: 'https://twitch.tv' }
  ];

  return (
    <div>
      {/* Reste du composant inchangé */}
      <section className="relative py-20 bg-card-pattern bg-cover bg-center">
        <div className="absolute inset-0 bg-poker-black bg-opacity-80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Blog Poker</h1>
            <p className="text-xl text-gray-300 mb-8">
              Stratégies avancées, analyses de mains, conseils de pro et actualités du monde du poker.
              Enrichissez votre jeu avec des contenus de qualité.
            </p>
            <div className="flex flex-col items-center">
              <button className="btn-primary mb-6">
                S'abonner à mes réseaux
              </button>
              <div className="flex flex-wrap justify-center gap-4">
                {socialNetworks.map((network, index) => (
                  <a 
                    key={index}
                    href={network.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-gray-300 hover:text-poker-red transition-colors duration-300"
                    title={network.name}
                  >
                    {network.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Reste du composant inchangé */}
    </div>
  );
};

export default Blog;