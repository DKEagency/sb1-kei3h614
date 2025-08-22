import React from 'react';
import { ExternalLink } from 'lucide-react';

interface AffiliateCardProps {
  title: string;
  logo: string;
  description: string;
  benefits: string[];
  link: string;
  code?: string;
}

const AffiliateCard: React.FC<AffiliateCardProps> = ({
  title,
  logo,
  description,
  benefits,
  link,
  code,
}) => {
  return (
    <div className="card hover-lift h-full flex flex-col">
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center mb-4">
          <div className="w-16 h-16 flex-shrink-0 flex items-center justify-center overflow-hidden mr-3 bg-poker-dark rounded-lg">
            <img src={logo} alt={title} className="w-full h-full object-cover" />
          </div>
          <h3 className="text-xl font-bold">{title}</h3>
        </div>
        <p className="text-gray-400 mb-4">{description}</p>
        <ul className="space-y-2 mb-6 flex-grow">
          {benefits.map((benefit, index) => (
            <li key={index} className="flex items-start">
              <span className="text-poker-red mr-2">•</span>
              <span className="text-sm">{benefit}</span>
            </li>
          ))}
        </ul>
        {code && (
          <div className="bg-poker-dark border border-poker-red/30 rounded p-3 mb-4 text-center">
            <p className="text-sm text-gray-400 mb-1">Code promo</p>
            <p className="font-bold text-poker-red">{code}</p>
          </div>
        )}
        <a 
          href={link} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="flex items-center justify-center bg-poker-red text-white font-bold py-3 px-6 rounded-md hover:bg-red-700 transition-all duration-300 mt-auto"
        >
          <span>Profiter de l'offre</span>
          <ExternalLink size={18} className="ml-2" />
        </a>
      </div>
    </div>
  );
};

export default AffiliateCard;