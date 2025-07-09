import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart } from 'lucide-react';

interface Seller {
  _id: string;
  name: string;
  avatar: string;
  level: string;
}

interface Gig {
  _id: string;
  title: string;
  images: string[];
  packages: {
    basic: {
      price: number;
    };
  };
  rating: number;
  reviewsCount: number;
  sellerId: Seller;
  featured?: boolean;
}

interface GigCardProps {
  gig: Gig;
}

export default function GigCard({ gig }: GigCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      <div className="relative">
        <img 
          src={gig.images[0]} 
          alt={gig.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {gig.featured && (
          <div className="absolute top-3 left-3 bg-orange-500 text-white px-2 py-1 rounded text-xs font-medium">
            Featured
          </div>
        )}
        <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors">
          <Heart className="h-4 w-4 text-gray-600" />
        </button>
      </div>
      
      <div className="p-4">
        {/* Seller Info */}
        <div className="flex items-center space-x-2 mb-3">
          <img 
            src={gig.sellerId.avatar} 
            alt={gig.sellerId.name}
            className="w-8 h-8 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-medium text-gray-900">{gig.sellerId.name}</p>
            <p className="text-xs text-gray-500">{gig.sellerId.level}</p>
          </div>
        </div>
        
        {/* Gig Title */}
        <Link 
          to={`/gig/${gig._id}`}
          className="block text-gray-900 hover:text-green-600 transition-colors"
        >
          <h3 className="font-medium text-sm line-clamp-2 mb-3">
            {gig.title}
          </h3>
        </Link>
        
        {/* Rating */}
        <div className="flex items-center space-x-1 mb-3">
          <Star className="h-4 w-4 text-yellow-500 fill-current" />
          <span className="text-sm font-medium text-gray-900">{gig.rating}</span>
          <span className="text-sm text-gray-500">({gig.reviewsCount})</span>
        </div>
        
        {/* Price */}
        <div className="flex items-center justify-between">
          <span className="text-gray-500 text-sm">Starting at</span>
          <div className="text-right">
            <span className="text-lg font-bold text-gray-900">${gig.packages.basic.price}</span>
          </div>
        </div>
      </div>
    </div>
  );
}