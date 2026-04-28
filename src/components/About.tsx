'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Palette, Home, Ruler } from 'lucide-react'
import Image from 'next/image'

export default function About() {
  return (
    <section id="about" className="py-24 bg-cream-50 relative overflow-hidden">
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
              {/* Main image */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 rounded-3xl overflow-hidden shadow-2xl"
              >
                <img 
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80" 
                  alt="Premium Interior Design" 
                  className="w-full h-full object-cover aspect-[4/5]"
                />
              </motion.div>

              {/* Floating card */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-8 -right-8 z-20 bg-white rounded-2xl p-6 shadow-xl"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-gold-400 to-gold-500 rounded-xl flex items-center justify-center">
                    <Palette className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">12+</div>
                    <div className="text-sm text-gray-600">Years of Excellence</div>
                  </div>
                </div>
              </motion.div>

              {/* Background decorative elements */}
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-12 -left-12 w-32 h-32 bg-gradient-to-br from-terracotta-300 to-terracotta-400 rounded-full opacity-30 blur-2xl"
              />
              <motion.div
                animate={{ rotate: [360, 0] }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="absolute -bottom-16 -left-8 w-40 h-40 bg-gradient-to-br from-gold-300 to-gold-400 rounded-full opacity-30 blur-2xl"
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
            <div>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="inline-block bg-terracotta-100 text-terracotta-600 px-4 py-2 rounded-full text-sm font-semibold mb-4"
              >
                About Asmat Group
              </motion.span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Crafting Dreams Into{' '}
                <span className="text-gradient">Reality</span>
              </h2>
            </div>

            <p className="text-lg text-gray-600 leading-relaxed">
              At Asmat Group, we believe that every space tells a story. Our team of passionate designers and architects work tirelessly to transform your vision into stunning reality. We don't just design spaces; we create experiences that resonate with your soul.
            </p>

            <p className="text-lg text-gray-600 leading-relaxed">
              With over 12 years of experience in premium interior design and real estate, we've helped hundreds of families find their perfect homes and create spaces that truly reflect who they are.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4">
              {[
                { icon: Home, title: 'Custom Design', desc: 'Tailored to your vision' },
                { icon: Ruler, title: 'Precision', desc: 'Attention to every detail' },
                { icon: Palette, title: 'Creative', desc: 'Innovative solutions' },
                { icon: ArrowRight, title: 'Results', desc: 'Exceeding expectations' },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-terracotta-100 rounded-lg flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-terracotta-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{item.title}</h4>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-terracotta-500 to-terracotta-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:shadow-terracotta-500/30 transition-all duration-300 flex items-center space-x-2"
            >
              <span>Learn More About Us</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
