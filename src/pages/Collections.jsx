import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Flower2, Mountain, Sparkles, Wind } from 'lucide-react';

const Collections = () => {
  const collections = [
    {
      id: 1,
      name: 'Floral Elegance',
      description: 'Delicate and romantic fragrances featuring the finest floral essences from around the world.',
      icon: <Flower2 className="w-16 h-16" />,
      scents: ['Rose', 'Jasmine', 'Peony', 'Lily of the Valley'],
      image: 'https://images.unsplash.com/photo-1615160460367-dcccd27e11ad?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lfGVufDB8fHx8MTc2NDMxMzY1NHww&ixlib=rb-4.1.0&q=85',
      color: 'from-pink-900 to-rose-900'
    },
    {
      id: 2,
      name: 'Oriental Mystique',
      description: 'Rich, exotic fragrances inspired by the opulent traditions of the East.',
      icon: <Sparkles className="w-16 h-16" />,
      scents: ['Oud', 'Amber', 'Saffron', 'Incense'],
      image: 'https://images.unsplash.com/photo-1680503504111-1bbc7fc2103e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBwZXJmdW1lfGVufDB8fHx8MTc2NDMxMzY1NHww&ixlib=rb-4.1.0&q=85',
      color: 'from-amber-900 to-orange-900'
    },
    {
      id: 3,
      name: 'Woody Essence',
      description: 'Sophisticated and grounding fragrances featuring precious woods and earthy notes.',
      icon: <Mountain className="w-16 h-16" />,
      scents: ['Sandalwood', 'Cedar', 'Vetiver', 'Patchouli'],
      image: 'https://images.unsplash.com/photo-1724732678052-1437962cbbab?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBwZXJmdW1lfGVufDB8fHx8MTc2NDMxMzY1NHww&ixlib=rb-4.1.0&q=85',
      color: 'from-stone-900 to-slate-900'
    },
    {
      id: 4,
      name: 'Fresh Breeze',
      description: 'Light, invigorating fragrances that capture the essence of nature\'s freshness.',
      icon: <Wind className="w-16 h-16" />,
      scents: ['Citrus', 'Marine', 'Green Tea', 'Mint'],
      image: 'https://images.unsplash.com/photo-1718466044521-d38654f3ba0a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwYm90dGxlc3xlbnwwfHx8fDE3NjQzMTM2NTl8MA&ixlib=rb-4.1.0&q=85',
      color: 'from-teal-900 to-cyan-900'
    }
  ];

  return (
    <div className="collections-page bg-black text-white min-h-screen">
      {/* Hero Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-amber-400 mb-6 tracking-wide">
            Our Collections
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light">
            Explore our curated fragrance families, each telling a unique olfactory story
          </p>
        </div>
      </section>

      {/* Collections Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {collections.map((collection, index) => (
              <div 
                key={collection.id}
                className="group relative overflow-hidden rounded-lg border border-amber-900/30 hover:border-amber-600/50 transition-all duration-500"
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img 
                    src={collection.image}
                    alt={collection.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${collection.color} opacity-90`}></div>
                </div>

                {/* Content */}
                <div className="relative z-10 p-8 min-h-[400px] flex flex-col justify-between">
                  <div>
                    <div className="text-amber-400 mb-4 transform group-hover:scale-110 transition-transform duration-300">
                      {collection.icon}
                    </div>
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-amber-400 mb-4">
                      {collection.name}
                    </h2>
                    <p className="text-lg text-gray-200 mb-6 font-light leading-relaxed">
                      {collection.description}
                    </p>
                    
                    {/* Key Scents */}
                    <div className="mb-6">
                      <h3 className="text-sm uppercase tracking-wider text-amber-300 mb-3 font-semibold">
                        Key Scents
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {collection.scents.map((scent, idx) => (
                          <span 
                            key={idx}
                            className="px-3 py-1 bg-black/40 backdrop-blur-sm border border-amber-700/50 rounded-full text-sm text-amber-200"
                          >
                            {scent}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <Link to="/products">
                    <Button 
                      className="w-full bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white transition-all duration-300 transform hover:scale-105"
                    >
                      Explore This Collection
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-amber-400 mb-6">
            Can't Decide?
          </h2>
          <p className="text-lg text-gray-300 mb-8 font-light">
            Let our fragrance experts help you find the perfect scent that matches your personality and style.
          </p>
          <Link to="/contact">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white px-8 py-6 text-lg transition-all duration-300 transform hover:scale-105"
            >
              Get Personalized Recommendations
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Collections;