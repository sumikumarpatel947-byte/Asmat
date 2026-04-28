'use client'

import { motion } from 'framer-motion'
import { MapPin, ArrowRight } from 'lucide-react'

const cities = [
  {
    name: 'Rewa',
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80',
    projects: 45
  },
  {
    name: 'Indore',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80',
    projects: 62
  },
  {
    name: 'Mumbai',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80',
    projects: 38
  },
  {
    name: 'Ahmedabad',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80',
    projects: 29
  },
  {
    name: 'Ujjain',
    image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&q=80',
    projects: 21
  }
]

export default function Cities() {
  return (
    <section className="py-24 bg-gradient-to-br from-cream-50 via-white to-terracotta-50/20 relative overflow-hidden">
      {/* Abstract background shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-terracotta-100/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold-100/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Our Presence Across India
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto font-light">
            Crafting exceptional spaces across major cities, bringing our vision of luxury to every corner
          </p>
        </motion.div>

        {/* Cities Grid - Mixed Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 items-stretch">
          {/* Featured City Card - Larger */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 lg:row-span-2"
          >
            <div className="relative h-full min-h-[400px] lg:min-h-[500px] rounded-3xl overflow-hidden group cursor-pointer">
              <img
                src={cities[0].image}
                alt={cities[0].name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
              
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <MapPin className="w-5 h-5 text-terracotta-400" />
                    <span className="text-terracotta-300 font-medium">Featured Location</span>
                  </div>
                  <h3 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3">
                    {cities[0].name}
                  </h3>
                  <p className="text-white/80 text-lg mb-6 max-w-md">
                    {cities[0].projects}+ Premium Projects Completed
                  </p>
                  <div className="inline-flex items-center space-x-2 text-white group-hover:space-x-4 transition-all duration-300">
                    <span className="font-medium">View Projects</span>
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Other City Cards */}
          {cities.slice(1).map((city, index) => (
            <motion.div
              key={city.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
            >
              <div className="relative h-64 md:h-80 lg:h-[240px] rounded-2xl overflow-hidden group cursor-pointer">
                <img
                  src={city.image}
                  alt={city.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent transition-opacity duration-300 group-hover:from-black/70" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-2">
                    {city.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <p className="text-white/70 text-sm">
                      {city.projects}+ Projects
                    </p>
                    <motion.div
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + index * 0.1, duration: 0.4 }}
                      className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white/30"
                    >
                      <ArrowRight className="w-5 h-5 text-white" />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center space-x-3 bg-white/60 backdrop-blur-sm px-6 py-4 rounded-full border border-terracotta-200 shadow-lg hover:shadow-xl hover:bg-white/80 transition-all duration-300 cursor-pointer group">
            <MapPin className="w-5 h-5 text-terracotta-600" />
            <span className="font-medium text-gray-700 group-hover:text-terracotta-700 transition-colors">
              Explore All Cities
            </span>
            <ArrowRight className="w-5 h-5 text-terracotta-600 group-hover:translate-x-1 transition-transform" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
