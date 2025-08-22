import React from 'react';
import { motion } from 'framer-motion';
import VideoCard from '../components/VideoCard';
import { Facebook, Instagram, Twitter, Youtube, Linkedin, Twitch } from 'lucide-react';

const Vlog: React.FC = () => {
  // Sample video data - réduit à 6 vidéos
  const videos = [
    {
      id: '1',
      title: 'Session live commentée : Comment j\'ai gagné 10k€ en une soirée',
      thumbnail: 'https://images.unsplash.com/photo-1596451190630-186aff535bf2?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
      date: '15 avril 2025',
      views: 4250,
      category: 'Session Live',
      duration: '1h 24min'
    },
    {
      id: '2',
      title: 'Analyse d\'une main complexe contre un pro : décisions critiques expliquées',
      thumbnail: 'https://images.unsplash.com/photo-1615412704911-55ca9cfcce7b?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
      date: '8 avril 2025',
      views: 3180,
      category: 'Analyse',
      duration: '32min'
    },
    {
      id: '3',
      title: 'Les bases du 3-bet/4-bet : Quand et comment les utiliser efficacement',
      thumbnail: 'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
      date: '1 avril 2025',
      views: 5620,
      category: 'Stratégie',
      duration: '45min'
    },
    {
      id: '4',
      title: 'Tournoi à 1000€ : Mon parcours jusqu\'à la table finale',
      thumbnail: 'https://images.unsplash.com/photo-1606167668584-78701c57f13d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
      date: '25 mars 2025',
      views: 7840,
      category: 'Session Live',
      duration: '2h 10min'
    },
    {
      id: '5',
      title: 'Comment j\'ai battu l\'IA de poker : Stratégies contre les bots',
      thumbnail: 'https://images.unsplash.com/photo-1535378917042-10a22c95931a?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
      date: '18 mars 2025',
      views: 6320,
      category: 'Stratégie',
      duration: '38min'
    },
    {
      id: '6',
      title: 'Review de session : Comment j\'ai identifié et corrigé mes fuites',
      thumbnail: 'https://images.unsplash.com/photo-1511193311914-0346f16efe90?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
      date: '10 mars 2025',
      views: 3950,
      category: 'Analyse',
      duration: '52min'
    }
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
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Vlog Poker</h1>
            <p className="text-xl text-gray-300 mb-8">
              Suivez mes aventures poker, analyses de mains et stratégies avancées à travers mes vidéos.
              Apprenez en vous divertissant !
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

      {/* Videos Grid Section */}
      <section className="py-12 bg-poker-black">
        <div className="container mx-auto px-4">
          <h2 className="section-title mb-8">Toutes les vidéos</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video) => (
              <div key={video.id} className="relative">
                <VideoCard 
                  id={video.id}
                  title={video.title}
                  thumbnail={video.thumbnail}
                  date={video.date}
                  views={video.views}
                  category={video.category}
                />
                <div className="absolute bottom-16 right-5 bg-poker-black bg-opacity-80 text-white text-xs font-bold px-2 py-1 rounded">
                  {video.duration}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Vlog;