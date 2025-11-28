import React from 'react';
import { Award, Leaf, Heart, Sparkles } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Award className="w-12 h-12" />,
      title: 'Excellence',
      description: 'We are committed to creating fragrances of unparalleled quality, using only the finest ingredients sourced from around the globe.'
    },
    {
      icon: <Leaf className="w-12 h-12" />,
      title: 'Sustainability',
      description: 'Our perfumes are crafted with respect for nature, using sustainable practices and ethically sourced materials.'
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: 'Passion',
      description: 'Every bottle represents our master perfumers\' dedication to the art of fragrance composition and their love for creating olfactory masterpieces.'
    },
    {
      icon: <Sparkles className="w-12 h-12" />,
      title: 'Innovation',
      description: 'We blend traditional perfumery techniques with modern innovation to create unique, memorable scents that stand the test of time.'
    }
  ];

  return (
    <div className="about-page bg-black text-white min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 px-4 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-amber-400 mb-6 tracking-wide">
            Our Story
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
            A journey of passion, craftsmanship, and the timeless art of perfumery
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-amber-400 mb-6">
                Founded in Elegance
              </h2>
              <p className="text-lg text-gray-300 mb-4 leading-relaxed font-light">
                Aurelia Scents was born from a singular vision: to create fragrances that transcend 
                time and trend, capturing the essence of sophistication and luxury in every bottle.
              </p>
              <p className="text-lg text-gray-300 mb-4 leading-relaxed font-light">
                Our founder, inspired by the legendary perfume houses of Paris and the rich olfactory 
                traditions of the Middle East, embarked on a quest to craft scents that would become 
                timeless classics.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed font-light">
                Today, Aurelia Scents stands as a testament to the marriage of traditional artisanal 
                craftsmanship and contemporary elegance, offering discerning individuals a collection 
                of fragrances that are as unique as they are unforgettable.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl transform transition-transform duration-500 hover:scale-105">
                <img 
                  src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwyfHxwZXJmdW1lJTIwYm90dGxlc3xlbnwwfHx8fDE3NjQzMTM2NTl8MA&ixlib=rb-4.1.0&q=85"
                  alt="Luxury perfume bottles"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center text-amber-400 mb-16">
            Our Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-lg border border-amber-900/30 hover:border-amber-600/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl hover:shadow-amber-900/20"
              >
                <div className="text-amber-400 mb-4">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-display font-bold text-amber-400 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-300 leading-relaxed font-light">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Master Perfumer Section */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-amber-400 mb-8">
            Master Perfumers
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light">
            Our team of master perfumers brings together decades of experience and an unwavering 
            commitment to the craft. Trained in the world's most prestigious fragrance houses, they 
            work tirelessly to create scents that evoke emotion, inspire confidence, and leave a 
            lasting impression.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;