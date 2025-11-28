import React, { useState } from 'react';
import { mockProducts } from '../data/mock';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Sparkles, Droplet } from 'lucide-react';

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(mockProducts.map(p => p.category))];

  const filteredProducts = selectedCategory === 'All' 
    ? mockProducts 
    : mockProducts.filter(p => p.category === selectedCategory);

  return (
    <div className="products-page bg-black text-white min-h-screen">
      {/* Hero Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-amber-400 mb-6 tracking-wide">
            Our Fragrances
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light">
            Discover our exquisite collection of luxury perfumes, each crafted to perfection
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 px-4 sticky top-20 bg-black/95 backdrop-blur-sm z-10 border-b border-amber-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map(category => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? 'default' : 'outline'}
                className={`transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-white'
                    : 'border-amber-600 text-amber-400 hover:bg-amber-600 hover:text-white'
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => (
              <div 
                key={product.id}
                className="group bg-gradient-to-br from-gray-900 to-gray-950 rounded-lg overflow-hidden border border-amber-900/30 hover:border-amber-600/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-900/30"
              >
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  {product.isBestseller && (
                    <Badge className="absolute top-4 right-4 bg-amber-600 text-white">
                      <Sparkles className="w-3 h-3 mr-1" /> Bestseller
                    </Badge>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="border-amber-600 text-amber-400">
                      {product.category}
                    </Badge>
                    <span className="text-gray-500 text-sm flex items-center gap-1">
                      <Droplet className="w-3 h-3" /> {product.size}
                    </span>
                  </div>
                  <h3 className="text-2xl font-display font-bold text-amber-400 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-gray-300 mb-4 font-light leading-relaxed">
                    {product.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-amber-400">
                      ${product.price}
                    </span>
                    <Button 
                      className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white transition-all duration-300"
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;