'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Home, Palette, Hammer, Key, Building2, Lightbulb } from 'lucide-react'

const services = [
  {
    icon: Home,
    title: 'Interior Design',
    description: 'Transform your living spaces into stunning reflections of your personality with our bespoke interior design services.',
    gradient: 'from-terracotta-500 to-terracotta-600',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80',
  },
  {
    icon: Building2,
    title: 'Real Estate',
    description: 'Find your dream property with our curated selection of premium homes and investment opportunities.',
    gradient: 'from-gold-500 to-gold-600',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80',
  },
  {
    icon: Hammer,
    title: 'Construction',
    description: 'From foundation to finishing, we deliver exceptional construction quality with attention to every detail.',
    gradient: 'from-terracotta-600 to-terracotta-700',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
  },
  {
    icon: Key,
    title: 'Renovation',
    description: 'Breathe new life into your existing spaces with our innovative renovation solutions.',
    gradient: 'from-gold-400 to-gold-500',
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&q=80',
  },
  {
    icon: Palette,
    title: 'Space Planning',
    description: 'Optimize your space with intelligent layouts that maximize functionality and aesthetic appeal.',
    gradient: 'from-terracotta-400 to-terracotta-500',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=80',
  },
  {
    icon: Lightbulb,
    title: 'Consultation',
    description: 'Get expert advice and guidance for your design and real estate decisions.',
    gradient: 'from-gold-300 to-gold-400',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-terracotta-100 to-transparent rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-gold-100 to-transparent rounded-full blur-3xl opacity-50" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-terracotta-100 text-terracotta-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Our Services
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What We Offer
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive design and real estate solutions tailored to bring your vision to life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 border border-gray-100"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-20`} />
              </div>

              {/* Content */}
              <div className="p-8">
                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className={`inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br ${service.gradient} rounded-2xl mb-6 shadow-lg -mt-12 relative z-10`}
                >
                  <service.icon className="w-7 h-7 text-white" />
                </motion.div>

                <h3 className="font-serif text-2xl font-bold text-gray-900 mb-3 group-hover:text-terracotta-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* CTA */}
                <motion.button
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-2 text-terracotta-600 font-semibold group-hover:text-terracotta-700 transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 text-center"
        >
          <button className="bg-gradient-to-r from-terracotta-500 to-terracotta-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:shadow-terracotta-500/30 transition-all duration-300">
            Explore All Services
          </button>
        </motion.div>
      </div>
    </section>
  )
}
