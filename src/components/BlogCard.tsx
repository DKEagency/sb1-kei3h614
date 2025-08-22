import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User } from 'lucide-react';

interface BlogCardProps {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  author: string;
  category: string;
}

const BlogCard: React.FC<BlogCardProps> = ({
  id,
  title,
  excerpt,
  image,
  date,
  author,
  category,
}) => {
  return (
    <article className="card hover-lift overflow-hidden h-full flex flex-col">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4 bg-poker-red text-white text-xs font-bold px-2 py-1 rounded">
          {category}
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center text-sm text-gray-400 mb-3">
          <div className="flex items-center mr-4">
            <Calendar size={14} className="mr-1" />
            <span>{date}</span>
          </div>
          <div className="flex items-center">
            <User size={14} className="mr-1" />
            <span>{author}</span>
          </div>
        </div>
        <h3 className="text-xl font-bold mb-2 hover:text-poker-red transition-colors">
          <Link to={`/blog/${id}`}>{title}</Link>
        </h3>
        <p className="text-gray-400 mb-4 line-clamp-2 flex-grow">{excerpt}</p>
        <Link 
          to={`/blog/${id}`} 
          className="text-poker-red font-semibold hover:underline mt-auto"
        >
          Lire la suite
        </Link>
      </div>
    </article>
  );
};

export default BlogCard;