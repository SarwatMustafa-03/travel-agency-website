// components/AboutUs.js
import React from 'react';
import { Target, Eye, History } from 'lucide-react';

const AboutUs = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Content */}
          <div className="animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Our <span className="text-teal-600">Story</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Founded in 2008, TravelHub began as a small family-owned business with a simple mission: 
              to make world-class travel experiences accessible to everyone. What started as a passion 
              project has grown into a trusted travel agency serving thousands of happy customers worldwide.
            </p>

            {/* Mission & Vision */}
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Target className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Our Mission</h3>
                  <p className="text-gray-600">
                    To create unforgettable travel experiences that inspire, connect, and transform lives 
                    through authentic cultural immersion and exceptional service.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Eye className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Our Vision</h3>
                  <p className="text-gray-600">
                    To be the world's most trusted travel companion, making extraordinary journeys 
                    accessible while promoting sustainable and responsible tourism.
                  </p>
                </div>
              </div>
            </div>

            {/* Values */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: 'Authenticity', desc: 'Real experiences' },
                { value: 'Excellence', desc: '5-star service' },
                { value: 'Sustainability', desc: 'Eco-friendly' },
                { value: 'Community', desc: 'Local support' }
              ].map((item, index) => (
                <div key={index} className="text-center p-4 bg-white rounded-xl shadow-sm">
                  <div className="font-bold text-teal-600">{item.value}</div>
                  <div className="text-sm text-gray-600">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Image & Stats */}
          <div className="relative animate-fade-in">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Our Team"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              
              {/* Floating Stats */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg">
                <div className="grid grid-cols-3 gap-4 text-center">
                  {[
                    { number: '15+', label: 'Years' },
                    { number: '50+', label: 'Countries' },
                    { number: '10K+', label: 'Travelers' }
                  ].map((stat, index) => (
                    <div key={index}>
                      <div className="text-2xl font-bold text-teal-600">{stat.number}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;