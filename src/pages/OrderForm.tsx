import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock, RotateCcw, Check, CreditCard, User, Mail, Phone, Building } from 'lucide-react';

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
  images: string[];
  packages: {
    basic: Package;
    standard: Package;
    premium: Package;
  };
  sellerId: {
    _id: string;
    name: string;
    avatar: string;
  };
}

interface OrderData {
  customerDetails: {
    fullName: string;
    email: string;
    phone: string;
    company: string;
    requirements: string;
  };
}

export default function OrderForm() {
  const { gigId, packageType } = useParams<{ gigId: string; packageType: string }>();
  const navigate = useNavigate();
  const [gig, setGig] = useState<Gig | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [orderData, setOrderData] = useState<OrderData>({
    customerDetails: {
      fullName: '',
      email: '',
      phone: '',
      company: '',
      requirements: ''
    }
  });

  useEffect(() => {
    if (gigId) {
      fetchGigDetails();
    }
  }, [gigId]);

  const fetchGigDetails = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/gigs/${gigId}`);
      const data = await response.json();
      setGig(data);
    } catch (error) {
      console.error('Error fetching gig details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gig || !packageType) return;

    setSubmitting(true);
    try {
      const selectedPackage = gig.packages[packageType as keyof typeof gig.packages];
      
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          gigId: gig._id,
          sellerId: gig.sellerId._id,
          packageType,
          ...orderData,
          price: selectedPackage.price,
          deliveryTime: selectedPackage.deliveryTime
        }),
      });

      if (response.ok) {
        const order = await response.json();
        navigate('/order-confirmation', { 
          state: { 
            order: {
              ...order,
              gig,
              selectedPackage
            }
          }
        });
      } else {
        alert('Error creating order. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting order:', error);
      alert('Error creating order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-300 rounded mb-4"></div>
              <div className="h-4 bg-gray-300 rounded mb-2"></div>
              <div className="h-32 bg-gray-300 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!gig || !packageType) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Order not found</h2>
          <p className="text-gray-600">Unable to load order details.</p>
        </div>
      </div>
    );
  }

  const selectedPackage = gig.packages[packageType as keyof typeof gig.packages];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-green-600 text-white p-6">
            <h1 className="text-2xl font-bold mb-2">Complete Your Order</h1>
            <p className="opacity-90">{gig.title} - {selectedPackage.title}</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Order Form */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <User className="h-5 w-5 mr-2" />
                    Your Information
                  </h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={orderData.customerDetails.fullName}
                        onChange={(e) => setOrderData({
                          ...orderData,
                          customerDetails: {
                            ...orderData.customerDetails,
                            fullName: e.target.value
                          }
                        })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Enter your full name"
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={orderData.customerDetails.email}
                          onChange={(e) => setOrderData({
                            ...orderData,
                            customerDetails: {
                              ...orderData.customerDetails,
                              email: e.target.value
                            }
                          })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="your@email.com"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={orderData.customerDetails.phone}
                          onChange={(e) => setOrderData({
                            ...orderData,
                            customerDetails: {
                              ...orderData.customerDetails,
                              phone: e.target.value
                            }
                          })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Company (Optional)
                      </label>
                      <input
                        type="text"
                        value={orderData.customerDetails.company}
                        onChange={(e) => setOrderData({
                          ...orderData,
                          customerDetails: {
                            ...orderData.customerDetails,
                            company: e.target.value
                          }
                        })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="Your company name"
                      />
                    </div>
                  </div>
                </div>

                {/* Project Requirements */}
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Project Requirements</h2>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Describe your requirements *
                    </label>
                    <textarea
                      rows={6}
                      required
                      value={orderData.customerDetails.requirements}
                      onChange={(e) => setOrderData({
                        ...orderData,
                        customerDetails: {
                          ...orderData.customerDetails,
                          requirements: e.target.value
                        }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Please provide detailed information about what you need..."
                    />
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-lg p-6 sticky top-4">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>
                  
                  {/* Seller Info */}
                  <div className="flex items-center space-x-3 mb-6">
                    <img 
                      src={gig.sellerId.avatar} 
                      alt={gig.sellerId.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium text-gray-900">{gig.sellerId.name}</p>
                      <p className="text-sm text-gray-600">Seller</p>
                    </div>
                  </div>
                  
                  {/* Package Details */}
                  <div className="space-y-3 mb-6">
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">{selectedPackage.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">{selectedPackage.description}</p>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-1 text-gray-600">
                        <Clock className="h-4 w-4" />
                        <span>Delivery:</span>
                      </div>
                      <span className="font-medium">{selectedPackage.deliveryTime}</span>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-1 text-gray-600">
                        <RotateCcw className="h-4 w-4" />
                        <span>Revisions:</span>
                      </div>
                      <span className="font-medium">
                        {selectedPackage.revisions === -1 ? 'Unlimited' : selectedPackage.revisions}
                      </span>
                    </div>
                  </div>
                  
                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-medium text-gray-900 mb-3">What's included:</h4>
                    <ul className="space-y-2">
                      {selectedPackage.features.map((feature, index) => (
                        <li key={index} className="flex items-center space-x-2 text-sm text-gray-700">
                          <Check className="h-4 w-4 text-green-600" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Price */}
                  <div className="border-t pt-4 mb-6">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total:</span>
                      <span className="text-green-600">${selectedPackage.price}</span>
                    </div>
                  </div>
                  
                  {/* Payment Method */}
                  <div className="bg-green-50 rounded-lg p-4 mb-6">
                    <div className="flex items-center space-x-2 text-green-800">
                      <CreditCard className="h-5 w-5" />
                      <span className="font-medium">Payment Method</span>
                    </div>
                    <p className="text-green-700 mt-2 text-sm">
                      Cash on Delivery - Pay when the work is completed and delivered
                    </p>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-green-600 text-white py-4 px-6 rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
                  >
                    {submitting ? 'Processing...' : `Place Order ($${selectedPackage.price})`}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}