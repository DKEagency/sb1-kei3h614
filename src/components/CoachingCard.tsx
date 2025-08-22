import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Check } from 'lucide-react';

interface CoachingCardProps {
  title: string;
  price: number;
  hourlyRate?: number;
  duration: number;
  features: string[];
  isPopular?: boolean;
  onSelect?: () => void;
}

const CoachingCard: React.FC<CoachingCardProps> = ({
  title,
  price,
  hourlyRate,
  duration,
  features,
  isPopular = false,
  onSelect
}) => {
  return (
    <div className={`card hover-lift transition-all duration-300 h-full flex flex-col`}>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <div className="flex items-end mb-4">
          <span className="text-3xl font-bold text-poker-white">{price}€</span>
          {hourlyRate && (
            <span className="text-gray-400 ml-2 text-sm">soit {hourlyRate}€/h</span>
          )}
        </div>
        <div className="flex items-center text-gray-400 mb-6">
          <Clock size={18} className="mr-2" />
          <span>{duration}h de coaching</span>
        </div>
        <ul className="space-y-3 mb-6 flex-grow">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <Check size={18} className="text-poker-red mr-2 mt-1 flex-shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        {onSelect ? (
          <button 
            onClick={onSelect}
            className={`block w-full text-center py-3 px-6 rounded-md font-bold transition-all duration-300 mt-auto ${
              isPopular 
                ? 'bg-poker-red text-white hover:bg-red-700' 
                : 'bg-poker-dark text-white border border-poker-red hover:bg-poker-red'
            }`}
          >
            Sélectionner
          </button>
        ) : (
          <Link 
            to="/booking" 
            className={`block text-center py-3 px-6 rounded-md font-bold transition-all duration-300 mt-auto ${
              isPopular 
                ? 'bg-poker-red text-white hover:bg-red-700' 
                : 'bg-poker-dark text-white border border-poker-red hover:bg-poker-red'
            }`}
          >
            Réserver
          </Link>
        )}
      </div>
    </div>
  );
};

export default CoachingCard;