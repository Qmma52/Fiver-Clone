import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import GigCard from '../components/GigCard';
import { Filter, SlidersHorizontal } from 'lucide-react';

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

interface Category {
  _id: string;
  name: string;
  description: string;
}

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const [gigs, setGigs] = useState<Gig[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('relevance');

  useEffect(() => {
    if (slug) {
      fetchGigs();
      fetchCategory();
    }
  }, [slug]);

  const fetchGigs = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/gigs?category=${slug}`);
      const data = await response.json();
      setGigs(data);
    } catch (error) {
      console.error('Error fetching gigs:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategory = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/categories');
      const categories = await response.json();
      const foundCategory = categories.find((cat: any) => cat.slug === slug);
      setCategory(foundCategory);
    } catch (error) {
      console.error('Error fetching category:', error);
    }
  };

  const sortedGigs = [...gigs].sort((a, b) => {
    switch (sortBy) {
      case 'price_low':
        return a.packages.basic.price - b.packages.basic.price;
      case 'price_high':
        return b.packages.basic.price - a.packages.basic.price;
      case 'rating':
        return b.rating - a.rating;
      case 'reviews':
        return b.reviewsCount - a.reviewsCount;
      default:
        return b.featured ? 1 : -1;
    }
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            {category?.name || 'Category'}
          </h1>
          <p className="text-lg text-gray-600">
            {category?.description || 'Explore services in this category'}
          </p>
        </div>

        {/* Filters and Sort */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <Filter className="h-4 w-4" />
                <span>Filters</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                <SlidersHorizontal className="h-4 w-4" />
                <span>Price Range</span>
              </button>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="relevance">Relevance</option>
                <option value="rating">Best Rating</option>
                <option value="reviews">Most Reviews</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-4">
          <p className="text-gray-600">
            {loading ? 'Loading...' : `${gigs.length} services available`}
          </p>
        </div>

        {/* Gigs Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="h-48 bg-gray-300 animate-pulse"></div>
                <div className="p-4">
                  <div className="h-4 bg-gray-300 rounded animate-pulse mb-2"></div>
                  <div className="h-6 bg-gray-300 rounded animate-pulse mb-4"></div>
                  <div className="h-4 bg-gray-300 rounded animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        ) : gigs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No services found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sortedGigs.map(gig => (
              <GigCard key={gig._id} gig={gig} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}