// components/TopDestinations.js
import React from 'react';
import { Star, MapPin, Clock } from 'lucide-react';

const TopDestinations = () => {
  const destinations = [
    {
      id: 1,
      name: 'Santorini, Greece',
      image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80',
      rating: 4.9,
      reviews: 1284,
      duration: '7 Days',
      price: '$1,299',
      featured: true
    },
    {
      id: 2,
      name: 'Bali, Indonesia',
      image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      rating: 4.8,
      reviews: 2156,
      duration: '10 Days',
      price: '$899',
      featured: false
    },
    {
      id: 3,
      name: 'Kyoto, Japan',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      rating: 4.7,
      reviews: 987,
      duration: '8 Days',
      price: '$1,599',
      featured: false
    },
    {
      id: 4,
      name: 'Swiss Alps',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
      rating: 4.9,
      reviews: 756,
      duration: '6 Days',
      price: '$1,899',
      featured: true
    }
  ];

  return (
    <section id="destinations" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Top <span className="text-teal-600">Destinations</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the world's most breathtaking places with our curated selection of top destinations
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {destinations.map((destination, index) => (
            <div
              key={destination.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Featured Badge */}
                {destination.featured && (
                  <div className="absolute top-4 left-4 bg-teal-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Featured
                  </div>
                )}
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-teal-600 transition-colors">
                    {destination.name}
                  </h3>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-teal-600">{destination.price}</div>
                    <div className="text-sm text-gray-500">per person</div>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium text-gray-700">{destination.rating}</span>
                  </div>
                  <span className="text-gray-500">({destination.reviews} reviews)</span>
                </div>

                {/* Duration */}
                <div className="flex items-center gap-2 text-gray-600 mb-4">
                  <Clock className="w-4 h-4" />
                  <span>{destination.duration}</span>
                </div>

                {/* Book Button */}
                <button className="w-full py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-teal-600 hover:text-white transition-all duration-300 group-hover:scale-105 font-medium">
                  Explore Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 border-2 border-teal-600 text-teal-600 rounded-full hover:bg-teal-600 hover:text-white transition-all duration-300 font-medium">
            View All Destinations
          </button>
        </div>
      </div>
    </section>
  );
};

export default TopDestinations;