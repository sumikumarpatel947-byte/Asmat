'use client'

import { motion } from 'framer-motion'
import { ArrowRight, ZoomIn } from 'lucide-react'
import { useState } from 'react'

const projects = [
  {
    title: 'Modern Villa',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
    description: 'Luxurious villa with contemporary design',
  },
  {
    title: 'Penthouse Suite',
    category: 'Interior Design',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
    description: 'Elegant penthouse with panoramic views',
  },
  {
    title: 'Commercial Hub',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    description: 'Modern office space design',
  },
  {
    title: 'Beach House',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80',
    description: 'Coastal retreat with stunning ocean views',
  },
  {
    title: 'Urban Loft',
    category: 'Interior Design',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80',
    description: 'Industrial chic loft conversion',
  },
  {
    title: 'Garden Estate',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    description: 'Lush garden estate with modern amenities',
  },
]

export default function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="projects" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-terracotta-100 text-terracotta-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Our Portfolio
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our collection of stunning transformations and exceptional designs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative rounded-3xl overflow-hidden cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Image */}
              <img 
                src={project.image} 
                alt={project.title}
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-8"
              >
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: hoveredIndex === index ? 0 : 20, opacity: hoveredIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <span className="text-gold-400 text-sm font-semibold mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-white/80 text-sm mb-4">
                    {project.description}
                  </p>
                  <button className="flex items-center space-x-2 text-white font-semibold hover:text-gold-400 transition-colors">
                    <span>View Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              </motion.div>

              {/* Zoom icon */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: hoveredIndex === index ? 1 : 0, opacity: hoveredIndex === index ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center"
              >
                <ZoomIn className="w-5 h-5 text-gray-900" />
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-12 text-center"
        >
          <button className="bg-gradient-to-r from-terracotta-500 to-terracotta-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:shadow-terracotta-500/30 transition-all duration-300">
            View All Projects
          </button>
        </motion.div>
      </div>
    </section>
  )
}
