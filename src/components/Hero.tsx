'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Mail, Phone, Sparkles } from 'lucide-react'
import dynamic from 'next/dynamic'

const Hero3D = dynamic(() => import('./Hero3D'), { ssr: false })

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80" 
          alt="Luxury Interior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-cream-50/95 via-cream-100/90 to-terracotta-50/85" />
      </div>
      
      <Hero3D />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full border border-terracotta-200"
            >
              <Sparkles className="w-4 h-4 text-terracotta-500" />
              <span className="text-sm font-medium text-terracotta-600">Premium Interior Design & Real Estate</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-gray-900"
            >
              We Don't Just Build{' '}
              <span className="text-gradient">Homes.</span>
              <br />
              We Reveal Who You've{' '}
              <span className="text-gradient">Always Been!</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-lg md:text-xl text-gray-600 max-w-xl leading-relaxed"
            >
              Transform your space into a reflection of your soul. Premium interior design and real estate services that bring your dreams to life.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button className="group bg-gradient-to-r from-terracotta-500 to-terracotta-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:shadow-terracotta-500/30 transition-all duration-300 flex items-center justify-center space-x-2">
                <span>Start Your Journey</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-50 transition-all duration-300 border border-gray-200">
                View Our Projects
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex items-center space-x-8 pt-8 border-t border-gray-200"
            >
              <div>
                <div className="text-3xl font-bold text-gray-900">150+</div>
                <div className="text-sm text-gray-600">Projects Completed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">98%</div>
                <div className="text-sm text-gray-600">Client Satisfaction</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gray-900">12+</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="hidden lg:block"
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20">
                <h3 className="font-serif text-2xl font-bold text-gray-900 mb-6">Get Free Consultation</h3>
                <form className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-500/20 outline-none transition-all"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-500/20 outline-none transition-all"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-500/20 outline-none transition-all"
                  />
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-500/20 outline-none transition-all text-gray-600">
                    <option>Select Service</option>
                    <option>Interior Design</option>
                    <option>Real Estate</option>
                    <option>Construction</option>
                    <option>Renovation</option>
                  </select>
                  <button className="w-full bg-gradient-to-r from-terracotta-500 to-terracotta-600 text-white py-4 rounded-xl font-semibold hover:shadow-lg hover:shadow-terracotta-500/30 transition-all duration-300">
                    Book Consultation
                  </button>
                </form>
              </div>
              
              {/* Floating elements */}
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-gold-400 to-gold-500 rounded-full opacity-60 blur-sm"
              />
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-br from-terracotta-400 to-terracotta-500 rounded-full opacity-40 blur-sm"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-3 bg-gray-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
