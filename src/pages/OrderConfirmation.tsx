import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { CheckCircle, Clock, User, CreditCard, Mail, Phone, FileText } from 'lucide-react';

export default function OrderConfirmation() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Order not found</h2>
          <p className="text-gray-600 mb-6">Unable to find your order information.</p>
          <Link 
            to="/"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
          >
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Success Header */}
          <div className="bg-green-600 text-white p-8 text-center">
            <CheckCircle className="h-16 w-16 mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-2">Order Placed Successfully!</h1>
            <p className="text-lg opacity-90">
              Your order has been submitted and the seller will start working on it soon
            </p>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Order Details */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Details</h2>
                
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <FileText className="h-5 w-5 text-gray-600" />
                      <span className="font-medium text-gray-900">Service Information</span>
                    </div>
                    <div className="ml-8">
                      <p className="font-bold text-lg">{order.gig.title}</p>
                      <p className="text-gray-600">{order.selectedPackage.title}</p>
                      <p className="text-gray-600">{order.selectedPackage.description}</p>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <User className="h-5 w-5 text-gray-600" />
                      <span className="font-medium text-gray-900">Seller Information</span>
                    </div>
                    <div className="ml-8 flex items-center space-x-3">
                      <img 
                        src={order.gig.sellerId.avatar} 
                        alt={order.gig.sellerId.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-medium">{order.gig.sellerId.name}</p>
                        <p className="text-sm text-gray-600">Professional Seller</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <Clock className="h-5 w-5 text-gray-600" />
                      <span className="font-medium text-gray-900">Delivery Information</span>
                    </div>
                    <div className="ml-8">
                      <p><strong>Delivery Time:</strong> {order.selectedPackage.deliveryTime}</p>
                      <p><strong>Revisions:</strong> {order.selectedPackage.revisions === -1 ? 'Unlimited' : order.selectedPackage.revisions}</p>
                      <p><strong>Order Date:</strong> {new Date().toLocaleDateString()}</p>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <CreditCard className="h-5 w-5 text-gray-600" />
                      <span className="font-medium text-gray-900">Payment</span>
                    </div>
                    <div className="ml-8">
                      <p><strong>Method:</strong> Cash on Delivery</p>
                      <p><strong>Total Amount:</strong> <span className="text-2xl font-bold text-green-600">${order.selectedPackage.price}</span></p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Customer Details */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Details</h2>
                
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <Mail className="h-5 w-5 text-gray-600" />
                      <span className="font-medium text-gray-900">Contact Information</span>
                    </div>
                    <div className="ml-8 space-y-2">
                      <p><strong>Name:</strong> {order.customerDetails.fullName}</p>
                      <p><strong>Email:</strong> {order.customerDetails.email}</p>
                      <p><strong>Phone:</strong> {order.customerDetails.phone}</p>
                      {order.customerDetails.company && (
                        <p><strong>Company:</strong> {order.customerDetails.company}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <FileText className="h-5 w-5 text-gray-600" />
                      <span className="font-medium text-gray-900">Project Requirements</span>
                    </div>
                    <div className="ml-8">
                      <p className="text-gray-700">{order.customerDetails.requirements}</p>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <CheckCircle className="h-5 w-5 text-gray-600" />
                      <span className="font-medium text-gray-900">What's Included</span>
                    </div>
                    <div className="ml-8">
                      <ul className="space-y-1">
                        {order.selectedPackage.features.map((feature: string, index: number) => (
                          <li key={index} className="flex items-center space-x-2 text-sm">
                            <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Important Information */}
            <div className="mt-8 bg-blue-50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-blue-900 mb-4">What Happens Next?</h3>
              <ul className="space-y-2 text-blue-800">
                <li>• The seller will review your requirements and start working on your project</li>
                <li>• You'll receive updates and can communicate directly with the seller</li>
                <li>• Payment will be collected only when the work is completed and delivered</li>
                <li>• You can request revisions as per the package terms</li>
                <li>• For any questions, you can contact our support team 24/7</li>
              </ul>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/"
                className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-medium text-center"
              >
                Browse More Services
              </Link>
              <button
                onClick={() => window.print()}
                className="bg-gray-600 text-white px-8 py-3 rounded-lg hover:bg-gray-700 transition-colors font-medium"
              >
                Print Order Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}