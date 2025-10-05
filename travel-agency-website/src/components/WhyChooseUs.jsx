// components/WhyChooseUs.js
import React from 'react';
import { Shield, Award, Users, Globe, Heart, Clock } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Best Safety Standards',
      description: 'Your safety is our top priority with certified guides and insured trips.'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Award Winning Service',
      description: 'Recognized as the best travel agency for 3 consecutive years.'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Expert Guides',
      description: 'Local experts who know hidden gems and cultural insights.'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Worldwide Coverage',
      description: 'Travel to 100+ destinations across all continents.'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Personalized Service',
      description: 'Customized itineraries tailored to your preferences.'
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: '24/7 Support',
      description: 'Round-the-clock customer support during your journey.'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-teal-50 to-blue-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Why <span className="text-teal-600">Choose Us</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We go above and beyond to make your travel experience unforgettable
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 group hover:scale-105 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-blue-500 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-800 mb-4 group-hover:text-teal-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 max-w-4xl mx-auto text-center">
          {[
            { number: '50K+', label: 'Happy Customers' },
            { number: '100+', label: 'Destinations' },
            { number: '15+', label: 'Years Experience' },
            { number: '98%', label: 'Satisfaction Rate' }
          ].map((stat, index) => (
            <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 100 + 600}ms` }}>
              <div className="text-3xl md:text-4xl font-bold text-teal-600 mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;