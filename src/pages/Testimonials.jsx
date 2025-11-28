import React from 'react';
import { mockTestimonials } from '../data/mock';
import { Star, Quote } from 'lucide-react';
import { Avatar, AvatarFallback } from '../components/ui/avatar';

const Testimonials = () => {
  return (
    <div className="testimonials-page bg-black text-white min-h-screen">
      {/* Hero Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-amber-400 mb-6 tracking-wide">
            What Our Clients Say
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light">
            Discover why discerning individuals choose Aurelia Scents
          </p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockTestimonials.map((testimonial, index) => (
              <div 
                key={testimonial.id}
                className="bg-gradient-to-br from-gray-900 to-gray-950 p-8 rounded-lg border border-amber-900/30 hover:border-amber-600/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-900/30"
              >
                {/* Quote Icon */}
                <div className="text-amber-600 mb-4">
                  <Quote className="w-10 h-10" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i}
                      className={`w-5 h-5 ${
                        i < testimonial.rating 
                          ? 'fill-amber-400 text-amber-400' 
                          : 'text-gray-600'
                      }`}
                    />
                  ))}
                </div>

                {/* Review */}
                <p className="text-gray-300 mb-6 leading-relaxed font-light italic">
                  "{testimonial.review}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-amber-900/30">
                  <Avatar className="h-12 w-12 border-2 border-amber-600">
                    <AvatarFallback className="bg-gradient-to-br from-amber-600 to-amber-500 text-white font-semibold">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-amber-400">{testimonial.name}</p>
                    <p className="text-sm text-gray-400">{testimonial.location}</p>
                  </div>
                </div>

                {/* Product */}
                {testimonial.product && (
                  <div className="mt-4 pt-4 border-t border-amber-900/30">
                    <p className="text-sm text-gray-500">
                      Purchased: <span className="text-amber-400 font-semibold">{testimonial.product}</span>
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-amber-400 mb-6">
            Join Our Community
          </h2>
          <p className="text-lg text-gray-300 mb-8 font-light">
            Experience the luxury of Aurelia Scents and share your own story with us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/products">
              <button className="px-8 py-4 bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white rounded-md transition-all duration-300 transform hover:scale-105 shadow-xl">
                Shop Now
              </button>
            </a>
            <a href="/contact">
              <button className="px-8 py-4 border-2 border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-black rounded-md transition-all duration-300 transform hover:scale-105">
                Share Your Experience
              </button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;