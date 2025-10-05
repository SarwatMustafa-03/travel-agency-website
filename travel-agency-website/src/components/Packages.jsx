// components/Packages.js
import React from 'react';
import { Check, Clock, Users, MapPin } from 'lucide-react';

const Packages = () => {
  const packages = [
    {
      id: 1,
      name: 'Starter Pack',
      price: '$499',
      duration: '3 Days',
      people: '2 People',
      destinations: '1 City',
      features: [
        '3 Star Accommodation',
        'Breakfast Included',
        'City Tour',
        'Airport Transfer',
        'Travel Insurance'
      ],
      popular: false
    },
    {
      id: 2,
      name: 'Popular Pack',
      price: '$899',
      duration: '7 Days',
      people: '4 People',
      destinations: '3 Cities',
      features: [
        '4 Star Accommodation',
        'Breakfast & Dinner',
        'All City Tours',
        'Private Transport',
        'Travel Insurance',
        'Guide Service',
        'Spa Access'
      ],
      popular: true
    },
    {
      id: 3,
      name: 'Premium Pack',
      price: '$1,499',
      duration: '14 Days',
      people: '6 People',
      destinations: '5+ Cities',
      features: [
        '5 Star Accommodation',
        'All Meals Included',
        'VIP Tours',
        'Luxury Transport',
        'Premium Insurance',
        'Dedicated Guide',
        'Spa & Wellness',
        'Adventure Activities'
      ],
      popular: false
    }
  ];

  return (
    <section id="packages" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Amazing <span className="text-teal-600">Packages</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose from our carefully crafted packages designed for every type of traveler
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <div
              key={pkg.id}
              className={`relative rounded-2xl overflow-hidden transition-all duration-500 hover:scale-105 ${
                pkg.popular 
                  ? 'shadow-2xl border-2 border-teal-500 transform scale-105' 
                  : 'shadow-lg border border-gray-200'
              } animate-fade-in`}
              style={{ animationDelay: `${index * 150}ms` }}
            >

              {/* Header */}
              <div className={`p-8 text-center ${
                pkg.popular ? 'bg-gradient-to-r from-teal-600 to-blue-600' : 'bg-gray-800'
              }`}>
                <h3 className="text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                <div className="text-4xl font-bold text-white mb-4">{pkg.price}</div>
            
              </div>

              {/* Details */}
              <div className="p-8 bg-white">
                {/* Package Info */}
                <div className="grid grid-cols-3 gap-4 mb-8 text-center">
                  <div className="flex flex-col items-center">
                    <Clock className="w-6 h-6 text-teal-600 mb-2" />
                    <span className="text-sm text-gray-600">{pkg.duration}</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Users className="w-6 h-6 text-teal-600 mb-2" />
                    <span className="text-sm text-gray-600">{pkg.people}</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <MapPin className="w-6 h-6 text-teal-600 mb-2" />
                    <span className="text-sm text-gray-600">{pkg.destinations}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-teal-600 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Book Button */}
                <button className={`w-full py-4 rounded-lg font-medium transition-all duration-300 ${
                  pkg.popular
                    ? 'bg-teal-600 text-white hover:bg-teal-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-teal-600 hover:text-white'
                }`}>
                  Book This Package
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Packages;