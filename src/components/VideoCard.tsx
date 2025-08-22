import React from 'react';
import { Calendar, Eye } from 'lucide-react';

interface VideoCardProps {
  id: string;
  title: string;
  thumbnail: string;
  date: string;
  views: number;
  category: string;
}

const VideoCard: React.FC<VideoCardProps> = ({
  id,
  title,
  thumbnail,
  date,
  views,
  category,
}) => {
  return (
    <div className="card hover-lift overflow-hidden h-full flex flex-col">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={thumbnail} 
          alt={title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
          <div className="w-16 h-16 rounded-full bg-poker-red bg-opacity-80 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
        <div className="absolute top-4 left-4 bg-poker-red text-white text-xs font-bold px-2 py-1 rounded">
          {category}
        </div>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold mb-2 line-clamp-2">{title}</h3>
        <div className="flex items-center text-sm text-gray-400 mt-auto">
          <div className="flex items-center mr-4">
            <Calendar size={14} className="mr-1" />
            <span>{date}</span>
          </div>
          <div className="flex items-center">
            <Eye size={14} className="mr-1" />
            <span>{views.toLocaleString()} vues</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;