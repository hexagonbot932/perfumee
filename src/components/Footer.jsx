import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Facebook, Instagram, Twitter, Mail } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Company: [
      { name: 'About Us', path: '/about' },
      { name: 'Our Story', path: '/about' },
      { name: 'Contact', path: '/contact' }
    ],
    Shop: [
      { name: 'All Products', path: '/products' },
      { name: 'Collections', path: '/collections' },
      { name: 'Bestsellers', path: '/products' }
    ],
    Support: [
      { name: 'Customer Reviews', path: '/testimonials' },
      { name: 'Shipping Info', path: '/contact' },
      { name: 'Returns', path: '/contact' }
    ]
  };

  const socialLinks = [
    { icon: <Facebook className="w-5 h-5" />, href: '#' },
    { icon: <Instagram className="w-5 h-5" />, href: '#' },
    { icon: <Twitter className="w-5 h-5" />, href: '#' },
    { icon: <Mail className="w-5 h-5" />, href: '/contact' }
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black border-t border-amber-900/30 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4 group">
              <Sparkles className="w-8 h-8 text-amber-400 group-hover:rotate-180 transition-transform duration-500" />
              <span className="text-2xl font-display font-bold text-amber-400">
                Aurelia Scents
              </span>
            </Link>
            <p className="text-gray-400 mb-6 font-light leading-relaxed max-w-md">
              Crafting timeless fragrances that capture the essence of luxury and elegance. 
              Each scent tells a unique story, designed to leave a lasting impression.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-amber-900/30 border border-amber-900/50 flex items-center justify-center text-amber-400 hover:bg-amber-600 hover:text-white hover:border-amber-600 transition-all duration-300 transform hover:scale-110"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-amber-400 font-semibold mb-4 text-lg">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-gray-400 hover:text-amber-400 transition-colors duration-300 font-light"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-amber-900/30 pt-8 mb-8">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-xl font-display font-bold text-amber-400 mb-2">
              Subscribe to Our Newsletter
            </h3>
            <p className="text-gray-400 mb-4 font-light">
              Get exclusive offers and updates on new fragrances
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 bg-gray-800 border border-amber-900/30 rounded-md text-white focus:outline-none focus:border-amber-600 transition-colors duration-300"
              />
              <button className="px-6 py-2 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white rounded-md transition-all duration-300 transform hover:scale-105">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-amber-900/30 pt-8 text-center">
          <p className="text-gray-500 text-sm font-light">
            &copy; {currentYear} Aurelia Scents. All rights reserved. Crafted with passion and elegance.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;