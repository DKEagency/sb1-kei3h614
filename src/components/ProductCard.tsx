import React from 'react';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  image: string;
  category: string;
  isDigital?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  title,
  price,
  image,
  category,
  isDigital = false,
}) => {
  return (
    <div className="card hover-lift overflow-hidden h-full flex flex-col">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4 bg-poker-dark text-white text-xs font-bold px-2 py-1 rounded">
          {category}
        </div>
        {isDigital && (
          <div className="absolute top-4 right-4 bg-poker-gold text-poker-black text-xs font-bold px-2 py-1 rounded">
            DIGITAL
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold mb-2">{title}</h3>
        <div className="flex justify-between items-center mt-auto">
          <span className="text-xl font-bold text-poker-white">{price}€</span>
          <button className="bg-poker-red text-white p-2 rounded-full hover:bg-red-700 transition-colors">
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;