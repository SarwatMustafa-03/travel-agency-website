// components/Hero.js
import React from 'react';
import { ChevronRight, Play } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center bg-gradient-to-r from-teal-900/80 to-blue-900/80">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80")'
        }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 z-10"></div>
      
      {/* Content */}
      <div className="relative z-20 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in">
          Discover The <span className="text-teal-300">World</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200 animate-slide-up">
          Explore breathtaking destinations with our expert travel guides. Your adventure of a lifetime starts here.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up delay-300">
          <button className="px-8 py-4 bg-teal-600 text-white rounded-full hover:bg-teal-700 transition-all duration-300 hover:scale-105 flex items-center gap-2 shadow-lg group">
            Book Your Trip
            <ChevronRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </button>
          
          <button className="px-8 py-4 bg-white/20 text-white rounded-full hover:bg-white/30 transition-all duration-300 backdrop-blur-sm flex items-center gap-2 group">
            <Play className="group-hover:scale-110 transition-transform" size={20} />
            Watch Story
          </button>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
          {[
            { number: '50+', label: 'Destinations' },
            { number: '10K+', label: 'Happy Travelers' },
            { number: '15+', label: 'Years Experience' }
          ].map((stat, index) => (
            <div key={index} className="text-center animate-fade-in" style={{ animationDelay: `${index * 200 + 500}ms` }}>
              <div className="text-2xl md:text-3xl font-bold text-teal-300">{stat.number}</div>
              <div className="text-gray-300 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;