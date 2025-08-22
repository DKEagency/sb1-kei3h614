import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Download, Mail, Check, Share2, Facebook, Twitter, Linkedin, Copy, Instagram } from 'lucide-react';

interface BlogArticleProps {
  articles: {
    id: string;
    title: string;
    excerpt: string;
    image: string;
    date: string;
    author: string;
    category: string;
    content: string;
  }[];
}

const BlogArticle: React.FC<BlogArticleProps> = ({ articles }) => {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<any>(null);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [email, setEmail] = useState('');
  const [downloadUrl, setDownloadUrl] = useState('');
  const [downloadType, setDownloadType] = useState<'resource' | 'image'>('resource');
  const [showShareOptions, setShowShareOptions] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    if (id && articles) {
      const foundArticle = articles.find(article => article.id === id);
      if (foundArticle) {
        setArticle(foundArticle);
        // Scroll to top when article changes
        window.scrollTo(0, 0);
      }
    }
  }, [id, articles]);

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

  // Fonction pour copier le lien de l'article
  const copyArticleLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    });
  };

  // Fonction pour partager sur les réseaux sociaux
  const shareOnSocial = (platform: string) => {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(article.title);
    
    let shareUrl = '';
    
    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
        break;
      case 'instagram':
        // Instagram ne permet pas le partage direct via URL, on peut juste ouvrir l'app
        shareUrl = 'https://www.instagram.com/';
        break;
      default:
        break;
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  };

  // Exposer la fonction handleDownload au niveau global pour les boutons dans le contenu HTML
  useEffect(() => {
    window.handleDownload = handleDownload;
  }, []);

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-poker-black">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Article non trouvé</h2>
          <p className="text-gray-400 mb-6">L'article que vous recherchez n'existe pas ou a été déplacé.</p>
          <Link to="/blog" className="btn-primary">
            Retour aux articles
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-16 bg-cover bg-center" style={{ backgroundImage: `url(${article.image})` }}>
        <div className="absolute inset-0 bg-poker-black bg-opacity-80"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/blog" className="inline-flex items-center text-gray-300 hover:text-poker-red mb-6 transition-colors">
              <ArrowLeft size={20} className="mr-2" />
              Retour aux articles
            </Link>
            <div className="flex justify-between items-start">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{article.title}</h1>
              <button 
                onClick={() => handleDownload(article.image, 'image')}
                className="bg-poker-dark p-2 rounded-full hover:bg-poker-red transition-colors"
                title="Télécharger l'image"
              >
                <Download size={20} />
              </button>
            </div>
            <div className="flex flex-wrap items-center text-sm text-gray-400 mb-4">
              <span className="mr-4">{article.date}</span>
              <span className="mr-4">Par {article.author}</span>
              <span className="bg-poker-red text-white text-xs font-bold px-2 py-1 rounded">
                {article.category}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Content Section */}
      <section className="py-12 bg-poker-black">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-poker-dark p-8 rounded-lg">
            <div 
              className="prose prose-invert max-w-none"
              dangerouslySetInnerHTML={{ 
                __html: article.content
                  .replace(/onClick="\(\) => handleDownload\('([^']*)'\)"/g, `onClick="window.handleDownload('$1')"`)
              }}
            />
            
            {/* Partage de l'article */}
            <div className="mt-10 pt-6 border-t border-poker-gray">
              <div className="flex flex-wrap items-center justify-between">
                <div className="relative">
                  <button 
                    onClick={() => setShowShareOptions(!showShareOptions)}
                    className="flex items-center bg-poker-dark hover:bg-poker-gray px-4 py-2 rounded-md transition-colors"
                  >
                    <Share2 size={18} className="mr-2 text-poker-red" />
                    <span>Partager cet article</span>
                  </button>
                  
                  {showShareOptions && (
                    <div className="absolute left-0 top-full mt-2 bg-poker-dark border border-poker-gray rounded-md shadow-xl z-10 p-3 w-64">
                      <div className="flex flex-col space-y-3">
                        <button 
                          onClick={() => shareOnSocial('facebook')}
                          className="flex items-center hover:text-poker-red transition-colors"
                        >
                          <Facebook size={18} className="mr-3" />
                          <span>Partager sur Facebook</span>
                        </button>
                        <button 
                          onClick={() => shareOnSocial('twitter')}
                          className="flex items-center hover:text-poker-red transition-colors"
                        >
                          <Twitter size={18} className="mr-3" />
                          <span>Partager sur Twitter</span>
                        </button>
                        <button 
                          onClick={() => shareOnSocial('linkedin')}
                          className="flex items-center hover:text-poker-red transition-colors"
                        >
                          <Linkedin size={18} className="mr-3" />
                          <span>Partager sur LinkedIn</span>
                        </button>
                        <button 
                          onClick={() => shareOnSocial('instagram')}
                          className="flex items-center hover:text-poker-red transition-colors"
                        >
                          <Instagram size={18} className="mr-3" />
                          <span>Partager sur Instagram</span>
                        </button>
                        <div className="border-t border-poker-gray my-2 pt-2">
                          <button 
                            onClick={copyArticleLink}
                            className="flex items-center hover:text-poker-red transition-colors"
                          >
                            <Copy size={18} className="mr-3" />
                            <span>{linkCopied ? "Lien copié !" : "Copier le lien"}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
                <Link to="/blog" className="text-poker-red hover:underline flex items-center">
                  <ArrowLeft size={16} className="mr-2" />
                  Retour au blog
                </Link>
              </div>
            </div>
          </div>
          
          {/* Newsletter CTA */}
          <div className="max-w-4xl mx-auto mt-10 bg-poker-dark p-8 rounded-lg">
            <div className="flex flex-col md:flex-row items-center">
              <div className="md:w-2/3 mb-6 md:mb-0 md:pr-8">
                <h3 className="text-2xl font-bold mb-2">Recevez mes conseils poker exclusifs</h3>
                <p className="text-gray-300">
                  Inscrivez-vous à ma newsletter pour recevoir des analyses de mains, des stratégies avancées et des offres spéciales directement dans votre boîte mail.
                </p>
              </div>
              <div className="md:w-1/3">
                <form className="space-y-3">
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
          </div>
          
          {/* Articles similaires */}
          <div className="max-w-4xl mx-auto mt-12">
            <h3 className="text-2xl font-bold mb-6">Articles similaires</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {articles
                .filter(a => a.id !== article.id)
                .slice(0, 3)
                .map(relatedArticle => (
                  <div key={relatedArticle.id} className="card hover-lift overflow-hidden">
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={relatedArticle.image} 
                        alt={relatedArticle.title} 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 bg-poker-red text-white text-xs font-bold px-2 py-1 rounded">
                        {relatedArticle.category}
                      </div>
                      <button 
                        onClick={() => handleDownload(relatedArticle.image, 'image')}
                        className="absolute top-4 right-4 bg-poker-dark p-2 rounded-full hover:bg-poker-red transition-colors"
                        title="Télécharger l'image"
                      >
                        <Download size={16} />
                      </button>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2 hover:text-poker-red transition-colors">
                        <Link to={`/blog/${relatedArticle.id}`}>{relatedArticle.title}</Link>
                      </h3>
                      <p className="text-gray-400 mb-4 line-clamp-2">{relatedArticle.excerpt}</p>
                      <Link 
                        to={`/blog/${relatedArticle.id}`} 
                        className="text-poker-red font-semibold hover:underline"
                      >
                        Lire la suite
                      </Link>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* Email Popup pour téléchargement */}
      {showEmailForm && (
        <div className="fixed inset-0 bg-poker-black bg-opacity-80 flex items-center justify-center z-50">
          <div className="bg-poker-dark p-8 rounded-lg max-w-md w-full">
            {!emailSubmitted ? (
              <>
                <h3 className="text-2xl font-bold mb-4">
                  {downloadType === 'image' 
                    ? "Téléchargez cette image" 
                    : "Téléchargez votre ressource gratuite"}
                </h3>
                <p className="text-gray-300 mb-6">
                  Inscrivez-vous à la newsletter pour recevoir {downloadType === 'image' ? "cette image" : "cette ressource"} et d'autres contenus exclusifs directement dans votre boîte mail.
                </p>
                <form onSubmit={handleEmailSubmit} className="space-y-4">
                  <div>
                    <label className="block text-gray-400 mb-2">Votre email</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail size={18} className="text-gray-400" />
                      </div>
                      <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 px-4 py-2 bg-poker-gray text-white rounded-md focus:outline-none focus:ring-2 focus:ring-poker-red"
                        placeholder="votre@email.com"
                        required
                      />
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <button 
                      type="button" 
                      onClick={() => setShowEmailForm(false)}
                      className="text-gray-400 hover:text-white"
                    >
                      Annuler
                    </button>
                    <button type="submit" className="btn-primary">
                      S'inscrire et télécharger
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="text-center py-4">
                <div className="w-16 h-16 bg-poker-red/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check size={32} className="text-poker-red" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Merci pour votre inscription !</h3>
                <p className="text-gray-300 mb-4">
                  Votre téléchargement va démarrer automatiquement dans quelques secondes.
                </p>
                <p className="text-gray-400 text-sm">
                  Vous recevrez également un email de confirmation avec le lien de téléchargement.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CSS pour les articles */}
      <style>{`
        .prose {
          color: #F5F5F5;
          max-width: 100%;
        }
        
        .prose h2 {
          color: #F5F5F5;
          font-size: 2rem;
          margin-top: 2rem;
          margin-bottom: 1rem;
          font-weight: 700;
        }
        
        .prose h3 {
          color: #F5F5F5;
          font-size: 1.5rem;
          margin-top: 1.5rem;
          margin-bottom: 0.75rem;
          font-weight: 700;
        }
        
        .prose h4 {
          color: #F5F5F5;
          font-size: 1.25rem;
          margin-top: 1.25rem;
          margin-bottom: 0.5rem;
          font-weight: 700;
        }
        
        .prose p {
          margin-top: 1rem;
          margin-bottom: 1rem;
          line-height: 1.7;
        }
        
        .prose ul {
          margin-top: 1rem;
          margin-bottom: 1rem;
          padding-left: 1.5rem;
          list-style-type: disc;
        }
        
        .prose li {
          margin-top: 0.5rem;
          margin-bottom: 0.5rem;
        }
        
        .prose a {
          color: #E31836;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        
        .prose a:hover {
          text-decoration: underline;
        }
        
        .prose strong {
          font-weight: 700;
          color: #F5F5F5;
        }
        
        .cta-box {
          background-color: #1E1E1E;
          border: 1px solid rgba(227, 24, 54, 0.3);
          border-radius: 8px;
          padding: 20px;
          margin: 30px 0;
        }
        
        .download-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #E31836;
          color: white;
          font-weight: bold;
          padding: 10px 20px;
          border-radius: 6px;
          margin-top: 15px;
          transition: all 0.3s ease;
          cursor: pointer;
        }
        
        .download-btn:hover {
          background-color: #c01530;
          transform: translateY(-2px);
        }
        
        .author-box {
          display: flex;
          align-items: center;
          background-color: #1E1E1E;
          border-top: 1px solid #333;
          padding-top: 20px;
          margin-top: 40px;
        }
        
        .author-img {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          object-fit: cover;
          margin-right: 15px;
        }
        
        .author-link {
          display: inline-block;
          color: #E31836;
          font-weight: bold;
          margin-top: 5px;
          transition: all 0.3s ease;
        }
        
        .author-link:hover {
          text-decoration: underline;
        }
        
        .video-embed {
          margin: 30px 0;
        }
        
        .video-container {
          position: relative;
          padding-bottom: 56.25%;
          height: 0;
          overflow: hidden;
          margin-top: 15px;
        }
        
        .video-container iframe {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border-radius: 8px;
        }
      `}</style>
    </div>
  );
};

export default BlogArticle;