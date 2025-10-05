import React, { useState } from 'react';
import { Menu, X, MapPin, Phone, Mail } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Destinations', href: '#destinations' },
    { name: 'Packages', href: '#packages' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-teal-600 text-white py-2">
        <div className="container mx-auto px-4 flex flex-wrap justify-between items-center text-xs sm:text-sm">
          <div className="flex items-center gap-4">
            <a href="tel:+1234567890" className="flex items-center gap-1 hover:text-teal-200 transition-colors">
              <Phone size={14} />
              <span className="hidden sm:inline">+123 456 7890</span>
            </a>
            <a href="mailto:info@travelagency.com" className="flex items-center gap-1 hover:text-teal-200 transition-colors">
              <Mail size={14} />
              <span className="hidden sm:inline">info@travelagency.com</span>
            </a>
          </div>
          <div className="flex items-center gap-1">
            <MapPin size={14} />
            <span>Serving Worldwide</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-teal-500 to-blue-500 rounded-full flex items-center justify-center">
              <MapPin className="text-white" size={24} />
            </div>
            <span className="text-2xl font-bold text-gray-800">
              Travel<span className="text-teal-600">Hub</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link, idx) => (
              <li key={idx}>
                <a
                  href={link.href}
                  className="text-gray-700 hover:text-teal-600 font-medium transition-colors duration-300 relative group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-teal-600 group-hover:w-full transition-all duration-300"></span>
                </a>
              </li>
            ))}
          </ul>

          {/* Book Now Button */}
          <button className="hidden md:block px-6 py-2 bg-teal-600 text-white rounded-full hover:bg-teal-700 transition-all duration-300 hover:scale-105 shadow-md">
            Book Now
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-700 p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-200">
            <ul className="space-y-2 mt-4">
              {navLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-2 text-gray-700 hover:bg-teal-50 hover:text-teal-600 rounded-lg transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <button className="w-full px-6 py-2 bg-teal-600 text-white rounded-full hover:bg-teal-700 transition-colors">
                  Book Now
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;