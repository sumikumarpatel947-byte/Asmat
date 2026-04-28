'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, Clock, Award, Users, Shield, Heart } from 'lucide-react'

const reasons = [
  {
    icon: Award,
    title: 'Award Winning',
    description: 'Recognized for excellence in design and customer satisfaction',
    color: 'text-gold-500',
    bgColor: 'bg-gold-100',
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Highly skilled professionals with years of experience',
    color: 'text-terracotta-500',
    bgColor: 'bg-terracotta-100',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description: 'We respect your time and deliver projects on schedule',
    color: 'text-blue-500',
    bgColor: 'bg-blue-100',
  },
  {
    icon: Shield,
    title: 'Quality Assured',
    description: 'Premium materials and craftsmanship guaranteed',
    color: 'text-green-500',
    bgColor: 'bg-green-100',
  },
  {
    icon: Heart,
    title: 'Client Focused',
    description: 'Your satisfaction is our top priority always',
    color: 'text-pink-500',
    bgColor: 'bg-pink-100',
  },
  {
    icon: CheckCircle2,
    title: 'Transparent Process',
    description: 'Clear communication at every step of the journey',
    color: 'text-purple-500',
    bgColor: 'bg-purple-100',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-gradient-to-br from-cream-50 to-cream-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-terracotta-100 text-terracotta-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Why Choose Us
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            The Asmat Advantage
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We go beyond expectations to deliver exceptional results that exceed your dreams.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group"
            >
              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-terracotta-100 to-transparent rounded-bl-3xl opacity-50" />

              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className={`inline-flex items-center justify-center w-14 h-14 ${reason.bgColor} rounded-2xl mb-6`}
              >
                <reason.icon className={`w-7 h-7 ${reason.color}`} />
              </motion.div>

              <h3 className="font-serif text-xl font-bold text-gray-900 mb-3 group-hover:text-terracotta-600 transition-colors">
                {reason.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-16 bg-gradient-to-r from-terracotta-500 to-terracotta-600 rounded-3xl p-12 text-center relative overflow-hidden"
        >
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: '30px 30px'
            }} />
          </div>

          <div className="relative z-10">
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Transform Your Space?
            </h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Let's create something extraordinary together. Get in touch today for a free consultation.
            </p>
            <button className="bg-white text-terracotta-600 px-8 py-4 rounded-full font-semibold hover:shadow-xl hover:shadow-black/20 transition-all duration-300">
              Schedule Consultation
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
