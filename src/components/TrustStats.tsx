'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { Award, Users, Building2, Star } from 'lucide-react'

function Counter({ end, duration = 2 }: { end: number, duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (isInView) {
      let startTime: number
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime
        const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
        setCount(Math.floor(progress * end))
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      requestAnimationFrame(animate)
    }
  }, [isInView, end, duration])

  return <span ref={ref}>{count}</span>
}

export default function TrustStats() {
  const featuredStat = {
    icon: Building2,
    value: 12,
    label: 'Years Experience',
    suffix: '+'
  }

  const stats = [
    { icon: Award, value: 150, label: 'Projects Completed', suffix: '+' },
    { icon: Users, value: 98, label: 'Client Satisfaction', suffix: '%' },
    { icon: Star, value: 500, label: 'Happy Clients', suffix: '+' },
  ]

  const badges = ['Featured in ArchDaily', 'Award Winning Design', 'ISO Certified', 'Top Rated']

  return (
    <section className="py-24 bg-gradient-to-br from-cream-50 via-cream-100 to-terracotta-50/30 relative overflow-hidden">
      {/* Abstract background shapes */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-terracotta-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-gold-200/20 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-terracotta-100/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Trusted by Excellence
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto font-light">
            Our numbers speak for themselves. We've been transforming spaces and exceeding expectations for over a decade.
          </p>
        </motion.div>

        {/* Split Layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
          {/* Featured Stat - Large Creative Display */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative bg-white/70 backdrop-blur-xl rounded-3xl p-12 lg:p-16 shadow-xl border border-white/50 h-full overflow-hidden group hover:shadow-2xl transition-all duration-500">
              {/* Decorative gradient overlay */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-terracotta-400/20 to-gold-400/20 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-700" />
              
              <div className="relative z-10 flex flex-col items-center justify-center h-full text-center space-y-6">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                  className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-terracotta-500 to-terracotta-600 rounded-3xl shadow-lg shadow-terracotta-500/30 mb-4"
                >
                  <featuredStat.icon className="w-12 h-12 text-white" />
                </motion.div>
                
                <div className="space-y-2">
                  <div className="text-7xl md:text-8xl lg:text-9xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-br from-terracotta-600 to-gold-600">
                    <Counter end={featuredStat.value} />
                    <span className="text-6xl md:text-7xl lg:text-8xl">{featuredStat.suffix}</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-semibold text-gray-800">
                    {featuredStat.label}
                  </h3>
                </div>

                <p className="text-gray-600 max-w-sm font-light">
                  A decade of crafting exceptional spaces and building lasting relationships
                </p>
              </div>
            </div>
          </motion.div>

          {/* Other Stats - Clean Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.02, y: -4 }}
                className="group"
              >
                <div className="relative bg-white/80 backdrop-blur-lg rounded-2xl p-8 shadow-lg border border-white/60 hover:shadow-xl transition-all duration-300 h-full">
                  {/* Subtle gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-terracotta-50/0 to-gold-50/0 group-hover:from-terracotta-50/50 group-hover:to-gold-50/50 rounded-2xl transition-all duration-500" />
                  
                  <div className="relative z-10 flex items-center space-x-6">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 8 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      className="flex-shrink-0 inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-terracotta-100 to-gold-100 rounded-2xl group-hover:from-terracotta-200 group-hover:to-gold-200 transition-colors"
                    >
                      <stat.icon className="w-8 h-8 text-terracotta-600" />
                    </motion.div>
                    
                    <div className="flex-1">
                      <div className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-1">
                        <Counter end={stat.value} />
                        <span className="text-3xl md:text-4xl">{stat.suffix}</span>
                      </div>
                      <h3 className="text-gray-700 font-medium text-lg">{stat.label}</h3>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-16 flex flex-wrap justify-center gap-6 lg:gap-8"
        >
          {badges.map((badge, index) => (
            <motion.div
              key={badge}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
              className="flex items-center space-x-3 bg-white/60 backdrop-blur-sm px-5 py-3 rounded-full border border-terracotta-200 shadow-sm hover:shadow-md hover:bg-white/80 transition-all duration-300"
            >
              <div className="w-2 h-2 bg-gradient-to-br from-terracotta-500 to-gold-500 rounded-full" />
              <span className="font-medium text-gray-700">{badge}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
