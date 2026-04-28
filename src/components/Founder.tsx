'use client'

import { motion } from 'framer-motion'
import { Quote, PenTool } from 'lucide-react'

export default function Founder() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 rounded-3xl overflow-hidden shadow-2xl"
              >
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&q=80" 
                  alt="Asmat Sayyed - Founder & CEO"
                  className="w-full aspect-[4/5] object-cover"
                />
              </motion.div>

              {/* Decorative elements */}
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br from-gold-300 to-gold-400 rounded-full opacity-40 blur-xl"
              />
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-6 -left-6 w-20 h-20 bg-gradient-to-br from-terracotta-400 to-terracotta-500 rounded-full opacity-30 blur-xl"
              />
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <Quote className="w-16 h-16 text-terracotta-200" />

            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
                Designing Futures with{' '}
                <span className="text-gradient">Purpose</span> and{' '}
                <span className="text-gradient">Passion</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Every space has a story waiting to be told. At Asmat Group, we believe in creating environments that not only look beautiful but feel like home. Our journey began with a simple vision: to transform spaces into experiences that resonate with the people who inhabit them.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                With over 12 years of experience in interior design and real estate, I've had the privilege of working with hundreds of families, helping them discover spaces that truly reflect who they are. Each project is a canvas, and we paint it with your dreams, your aspirations, and your unique personality.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our commitment to excellence, attention to detail, and passion for design sets us apart. We don't just build structures; we craft legacies that stand the test of time.
              </p>
            </div>

            <div className="flex items-center space-x-4 pt-4">
              <div className="h-px bg-gradient-to-r from-terracotta-500 to-transparent flex-1" />
              <div className="flex items-center space-x-2">
                <PenTool className="w-8 h-8 text-terracotta-500" />
                <span className="font-serif text-xl text-gray-700 italic">Asmat Sayyed</span>
              </div>
              <div className="h-px bg-gradient-to-l from-terracotta-500 to-transparent flex-1" />
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-terracotta-600">12+</div>
                <div className="text-sm text-gray-600">Years</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-terracotta-600">500+</div>
                <div className="text-sm text-gray-600">Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-terracotta-600">150+</div>
                <div className="text-sm text-gray-600">Projects</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
