import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Play } from 'lucide-react';

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const popularSearches = [
    'Logo Design', 'WordPress', 'Voice Over', 'Video Editing', 'SEO', 'Social Media'
  ];

  return (
    <div className="relative bg-gradient-to-r from-green-600 to-green-800 text-white overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Find the perfect
              <span className="block text-green-200">freelance</span>
              services for your business
            </h1>
            
            <div className="mb-8">
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  placeholder="Try 'building mobile app'"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-4 pr-16 py-4 text-gray-900 rounded-lg text-lg focus:ring-2 focus:ring-green-300 focus:outline-none"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors"
                >
                  <Search className="h-5 w-5" />
                </button>
              </form>
            </div>
            
            <div className="flex flex-wrap gap-2">
              <span className="text-green-200 text-sm">Popular:</span>
              {popularSearches.map((search, index) => (
                <button
                  key={index}
                  onClick={() => navigate(`/search?q=${encodeURIComponent(search)}`)}
                  className="text-sm border border-green-300 rounded-full px-3 py-1 hover:bg-green-700 transition-colors"
                >
                  {search}
                </button>
              ))}
            </div>
          </div>
          
          {/* Right Content */}
          <div className="relative">
            <div className="bg-white bg-opacity-10 rounded-2xl p-8 backdrop-blur-sm">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <Play className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Trusted by</h3>
                  <p className="text-green-200">5M+ businesses worldwide</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold">500K+</div>
                  <div className="text-green-200 text-sm">Active Sellers</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">1M+</div>
                  <div className="text-green-200 text-sm">Orders Completed</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">4.9/5</div>
                  <div className="text-green-200 text-sm">Average Rating</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">24/7</div>
                  <div className="text-green-200 text-sm">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}