'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'
import { useState } from 'react'

const testimonials = [
  {
    name: 'Pallavi Kushwaha',
    role: 'Homeowner',
    rating: 5,
    text: 'Asmat Group transformed our house into a home. Their attention to detail and understanding of our vision was exceptional. Highly recommended!',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
  },
  {
    name: 'Ashish Verma',
    role: 'Business Owner',
    rating: 5,
    text: 'The commercial space they designed for us exceeded all expectations. Professional, creative, and delivered on time. A truly premium experience.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
  },
  {
    name: 'Mubina Mehmood Khan',
    role: 'Interior Design Client',
    rating: 5,
    text: 'Working with Asmat Group was a dream. They brought our vision to life with such elegance and sophistication. Absolutely stunning work!',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
  },
  {
    name: 'Arpita Gupta',
    role: 'Real Estate Investor',
    rating: 5,
    text: 'Their real estate services are top-notch. Found the perfect property that matched all our requirements. Trustworthy and reliable.',
    image: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=200&q=80',
  },
  {
    name: 'Nikhil Raj',
    role: 'Renovation Client',
    rating: 5,
    text: 'The renovation work was flawless. They respected our budget while delivering premium quality. Will definitely work with them again.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
  },
]

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="py-24 bg-gradient-to-br from-cream-50 to-cream-100 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-terracotta-100 to-gold-100 rounded-full blur-3xl opacity-30" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-terracotta-100 text-terracotta-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Testimonials
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Hear from our satisfied clients.
          </p>
        </motion.div>

        {/* Featured testimonial */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          key={activeIndex}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            {/* Quote icon */}
            <Quote className="absolute top-8 right-8 w-20 h-20 text-terracotta-100" />

            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
              {/* Avatar */}
              <img 
                src={testimonials[activeIndex].image} 
                alt={testimonials[activeIndex].name}
                className="w-24 h-24 rounded-full flex-shrink-0 object-cover"
              />

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                <div className="flex justify-center md:justify-start mb-4">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold-400 text-gold-400" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-6 font-serif italic">
                  "{testimonials[activeIndex].text}"
                </p>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">{testimonials[activeIndex].name}</h4>
                  <p className="text-terracotta-600 font-medium">{testimonials[activeIndex].role}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Testimonial dots */}
        <div className="flex justify-center gap-3 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? 'bg-terracotta-500 w-8'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        {/* Mini testimonials */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {testimonials.slice(0, 4).map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              onClick={() => setActiveIndex(index)}
              className={`bg-white rounded-2xl p-4 cursor-pointer transition-all duration-300 hover:shadow-lg ${
                activeIndex === index ? 'ring-2 ring-terracotta-500' : ''
              }`}
            >
              <div className="flex items-center space-x-3">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full flex-shrink-0 object-cover"
                />
                <div className="min-w-0">
                  <h5 className="font-semibold text-gray-900 text-sm truncate">{testimonial.name}</h5>
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-gold-400 text-gold-400" />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
