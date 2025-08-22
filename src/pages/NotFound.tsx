import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-poker-black">
      <div className="container mx-auto px-4">
        <div className="max-w-lg mx-auto text-center">
          <h1 className="text-9xl font-bold text-poker-red mb-6">404</h1>
          <h2 className="text-3xl font-bold mb-4">Page non trouvée</h2>
          <p className="text-xl text-gray-400 mb-8">
            La page que vous recherchez n'existe pas ou a été déplacée.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/" className="btn-primary flex items-center justify-center">
              <Home size={20} className="mr-2" />
              Retour à l'accueil
            </Link>
            <button 
              onClick={() => window.history.back()} 
              className="btn-secondary flex items-center justify-center"
            >
              <ArrowLeft size={20} className="mr-2" />
              Page précédente
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;