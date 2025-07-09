import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Star, MapPin, Clock, Languages, Award } from 'lucide-react';
import GigCard from '../components/GigCard';

interface Seller {
  _id: string;
  name: string;
  username: string;
  avatar: string;
  title: string;
  description: string;
  location: string;
  languages: string[];
  skills: string[];
  rating: number;
  reviewsCount: number;
  level: string;
  responseTime: string;
  joinedDate: string;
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
  sellerId: {
    _id: string;
    name: string;
    avatar: string;
    level: string;
  };
  featured?: boolean;
}

export default function SellerProfile() {
  const { id } = useParams<{ id: string }>();
  const [seller, setSeller] = useState<Seller | null>(null);
  const [gigs, setGigs] = useState<Gig[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchSellerDetails();
      fetchSellerGigs();
    }
  }, [id]);

  const fetchSellerDetails = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/sellers/${id}`);
      const data = await response.json();
      setSeller(data);
    } catch (error) {
      console.error('Error fetching seller details:', error);
    }
  };

  const fetchSellerGigs = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/sellers/${id}/gigs`);
      const data = await response.json();
      setGigs(data);
    } catch (error) {
      console.error('Error fetching seller gigs:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="animate-pulse">
              <div className="flex items-center space-x-6 mb-8">
                <div className="w-24 h-24 bg-gray-300 rounded-full"></div>
                <div className="flex-1">
                  <div className="h-8 bg-gray-300 rounded mb-2"></div>
                  <div className="h-4 bg-gray-300 rounded mb-4"></div>
                  <div className="h-20 bg-gray-300 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!seller) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Seller not found</h2>
          <p className="text-gray-600">The seller profile you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Seller Profile Header */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex flex-col md:flex-row items-start space-y-6 md:space-y-0 md:space-x-8">
            {/* Avatar and Basic Info */}
            <div className="flex-shrink-0">
              <img 
                src={seller.avatar} 
                alt={seller.name}
                className="w-32 h-32 rounded-full object-cover"
              />
            </div>
            
            {/* Seller Details */}
            <div className="flex-1">
              <div className="mb-4">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{seller.name}</h1>
                <p className="text-xl text-gray-600 mb-2">{seller.title}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="font-medium">{seller.rating}</span>
                    <span>({seller.reviewsCount} reviews)</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Award className="h-4 w-4" />
                    <span>{seller.level}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>{seller.location}</span>
                  </div>
                </div>
              </div>
              
              <p className="text-gray-700 mb-6 leading-relaxed">{seller.description}</p>
              
              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{seller.rating}</div>
                  <div className="text-sm text-gray-600">Rating</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{seller.reviewsCount}</div>
                  <div className="text-sm text-gray-600">Reviews</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{seller.responseTime}</div>
                  <div className="text-sm text-gray-600">Response Time</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{gigs.length}</div>
                  <div className="text-sm text-gray-600">Active Gigs</div>
                </div>
              </div>
              
              {/* Languages and Skills */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium text-gray-900 mb-2 flex items-center">
                    <Languages className="h-4 w-4 mr-2" />
                    Languages
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {seller.languages.map((language, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm"
                      >
                        {language}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-2">Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {seller.skills.map((skill, index) => (
                      <span 
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Seller's Gigs */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Services by {seller.name} ({gigs.length})
          </h2>
          
          {gigs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">This seller hasn't created any services yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {gigs.map(gig => (
                <GigCard key={gig._id} gig={gig} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}