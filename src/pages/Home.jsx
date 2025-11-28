import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1761437856311-3ba13025f161?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBlbGVnYW50JTIwZ29sZCUyMGFic3RyYWN0fGVufDB8fHx8MTc2NDMxMzY5Mnww&ixlib=rb-4.1.0&q=85)',
          }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="flex justify-center mb-6 animate-float">
            <Sparkles className="w-16 h-16 text-amber-400" strokeWidth={1.5} />
          </div>
          <h1 className="text-6xl md:text-8xl font-display font-bold text-white mb-6 tracking-wide">
            Aurelia Scents
          </h1>
          <p className="text-xl md:text-2xl text-amber-100 mb-4 font-light tracking-wider">
            Where Elegance Meets Essence
          </p>
          <p className="text-lg text-gray-300 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Discover our curated collection of luxury fragrances, crafted with the finest ingredients
            to captivate your senses and elevate your presence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white px-8 py-6 text-lg transition-all duration-300 transform hover:scale-105 shadow-xl"
              >
                Explore Collection <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/about">
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-black px-8 py-6 text-lg transition-all duration-300 transform hover:scale-105"
              >
                Our Story
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-amber-400 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-amber-400 rounded-full animate-scroll"></div>
          </div>
        </div>
      </section>

      {/* Brand Intro Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-amber-400 mb-6">
            The Art of Perfumery
          </h2>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-8 font-light">
            At Aurelia Scents, we believe that fragrance is more than just a scent—it's an expression 
            of your unique personality, a memory captured in a bottle, and an invisible accessory that 
            completes your presence.
          </p>
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed font-light">
            Each fragrance in our collection tells a story, carefully composed with rare and precious 
            ingredients from around the world. From the sun-kissed valleys of Grasse to the exotic 
            gardens of the Orient, we source only the finest essences.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;