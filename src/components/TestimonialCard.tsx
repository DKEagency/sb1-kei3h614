import React from 'react';
import { Star } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  avatar: string;
  rating: number;
  text: string;
  date: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  name,
  avatar,
  rating,
  text,
  date,
}) => {
  return (
    <div className="card p-6 hover-lift h-full flex flex-col">
      <div className="flex items-center mb-4">
        <div className="w-16 h-16 rounded-full overflow-hidden mr-4">
          <img 
            src={avatar} 
            alt={name} 
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h4 className="font-bold">{name}</h4>
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={16} 
                className={i < rating ? "text-poker-gold fill-current" : "text-gray-600"} 
              />
            ))}
          </div>
        </div>
      </div>
      <p className="text-gray-300 mb-3 flex-grow">{text}</p>
      <p className="text-sm text-gray-500 mt-auto">{date}</p>
    </div>
  );
};

export default TestimonialCard;