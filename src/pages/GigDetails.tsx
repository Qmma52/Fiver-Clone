import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Clock, RotateCcw, Check, Heart, Share, ArrowLeft } from 'lucide-react';

interface Seller {
  _id: string;
  name: string;
  username: string;
  avatar: string;
  title: string;
  location: string;
  level: string;
  rating: number;
  reviewsCount: number;
  responseTime: string;
  languages: string[];
}

interface Package {
  title: string;
  description: string;
  price: number;
  deliveryTime: string;
  revisions: number;
  features: string[];
}

interface Gig {
  _id: string;
  title: string;
  description: string;
  images: string[];
  tags: string[];
  packages: {
    basic: Package;
    standard: Package;
    premium: Package;
  };
  rating: number;
  reviewsCount: number;
  sellerId: Seller;
  categoryId: {
    name: string;
  };
}

interface Review {
  _id: string;
  customerName: string;
  customerAvatar: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export default function GigDetails() {
  const { id } = useParams<{ id: string }>();
  const [gig, setGig] = useState<Gig | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPackage, setSelectedPackage] = useState<'basic' | 'standard' | 'premium'>('basic');

  useEffect(() => {
    if (id) {
      fetchGigDetails();
      fetchReviews();
    }
  }, [id]);

  const fetchGigDetails = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/gigs/${id}`);
      const data = await response.json();
      setGig(data);
    } catch (error) {
      console.error('Error fetching gig details:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/gigs/${id}/reviews`);
      const data = await response.json();
      setReviews(data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="h-8 bg-gray-300 rounded animate-pulse mb-4"></div>
              <div className="h-64 bg-gray-300 rounded animate-pulse mb-6"></div>
              <div className="h-32 bg-gray-300 rounded animate-pulse"></div>
            </div>
            <div>
              <div className="h-96 bg-gray-300 rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!gig) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Gig not found</h2>
          <p className="text-gray-600">The service you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const currentPackage = gig.packages[selectedPackage];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
          <Link to="/" className="hover:text-green-600">Home</Link>
          <span>/</span>
          <span>{gig.categoryId.name}</span>
          <span>/</span>
          <span className="text-gray-900">{gig.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Title and Seller Info */}
            <div className="mb-6">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                {gig.title}
              </h1>
              
              <div className="flex items-center space-x-4 mb-4">
                <img 
                  src={gig.sellerId.avatar} 
                  alt={gig.sellerId.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <Link 
                    to={`/seller/${gig.sellerId._id}`}
                    className="font-medium text-gray-900 hover:text-green-600"
                  >
                    {gig.sellerId.name}
                  </Link>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <span>{gig.sellerId.level}</span>
                    <span>•</span>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span>{gig.rating}</span>
                      <span>({gig.reviewsCount})</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Images */}
            <div className="mb-8">
              <img 
                src={gig.images[0]} 
                alt={gig.title}
                className="w-full h-64 md:h-80 object-cover rounded-lg"
              />
            </div>

            {/* Description */}
            <div className="bg-white rounded-lg p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">About This Gig</h2>
              <p className="text-gray-700 leading-relaxed">{gig.description}</p>
              
              <div className="mt-6">
                <h3 className="font-medium text-gray-900 mb-2">Tags:</h3>
                <div className="flex flex-wrap gap-2">
                  {gig.tags.map((tag, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* About the Seller */}
            <div className="bg-white rounded-lg p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">About The Seller</h2>
              <div className="flex items-start space-x-4">
                <img 
                  src={gig.sellerId.avatar} 
                  alt={gig.sellerId.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1">{gig.sellerId.name}</h3>
                  <p className="text-gray-600 mb-2">{gig.sellerId.title}</p>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">From:</span>
                      <span className="ml-2 text-gray-900">{gig.sellerId.location}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Response time:</span>
                      <span className="ml-2 text-gray-900">{gig.sellerId.responseTime}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Languages:</span>
                      <span className="ml-2 text-gray-900">{gig.sellerId.languages.join(', ')}</span>
                    </div>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 fill-current mr-1" />
                      <span className="text-gray-900">{gig.sellerId.rating} ({gig.sellerId.reviewsCount} reviews)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Reviews */}
            <div className="bg-white rounded-lg p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Reviews ({reviews.length})
              </h2>
              
              {reviews.length === 0 ? (
                <p className="text-gray-600">No reviews yet.</p>
              ) : (
                <div className="space-y-6">
                  {reviews.map(review => (
                    <div key={review._id} className="border-b border-gray-200 pb-6 last:border-b-0">
                      <div className="flex items-start space-x-4">
                        <img 
                          src={review.customerAvatar} 
                          alt={review.customerName}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h4 className="font-medium text-gray-900">{review.customerName}</h4>
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`h-4 w-4 ${i < review.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} 
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-gray-700">{review.comment}</p>
                          <p className="text-sm text-gray-500 mt-2">
                            {new Date(review.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar - Package Selection */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg sticky top-4">
              {/* Package Tabs */}
              <div className="border-b">
                <div className="flex">
                  {(['basic', 'standard', 'premium'] as const).map((packageType) => (
                    <button
                      key={packageType}
                      onClick={() => setSelectedPackage(packageType)}
                      className={`flex-1 py-3 px-4 text-sm font-medium capitalize ${
                        selectedPackage === packageType
                          ? 'text-green-600 border-b-2 border-green-600'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {packageType}
                    </button>
                  ))}
                </div>
              </div>

              {/* Package Content */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {currentPackage.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {currentPackage.description}
                  </p>
                </div>

                <div className="flex items-center justify-between mb-6">
                  <div className="text-2xl font-bold text-gray-900">
                    ${currentPackage.price}
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{currentPackage.deliveryTime}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <RotateCcw className="h-4 w-4" />
                      <span>{currentPackage.revisions === -1 ? 'Unlimited' : currentPackage.revisions} Revisions</span>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-3">What's included:</h4>
                  <ul className="space-y-2">
                    {currentPackage.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-2 text-sm text-gray-700">
                        <Check className="h-4 w-4 text-green-600" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <Link
                    to={`/order/${gig._id}/${selectedPackage}`}
                    className="w-full bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors font-medium text-center block"
                  >
                    Continue (${currentPackage.price})
                  </Link>
                  
                  <div className="flex space-x-2">
                    <button className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2">
                      <Heart className="h-4 w-4" />
                      <span>Save</span>
                    </button>
                    <button className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2">
                      <Share className="h-4 w-4" />
                      <span>Share</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}