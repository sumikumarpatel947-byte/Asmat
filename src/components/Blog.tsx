'use client'

import { motion } from 'framer-motion'
import { Calendar, ArrowRight, Clock } from 'lucide-react'

const blogPosts = [
  {
    title: '5 Trends Shaping Modern Interior Design in 2024',
    excerpt: 'Discover the latest trends that are revolutionizing how we design and experience our living spaces.',
    date: 'Dec 15, 2023',
    readTime: '5 min read',
    category: 'Design Trends',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80',
  },
  {
    title: 'The Art of Sustainable Luxury Living',
    excerpt: 'How eco-friendly design meets premium aesthetics to create spaces that are both beautiful and responsible.',
    date: 'Dec 10, 2023',
    readTime: '7 min read',
    category: 'Sustainability',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80',
  },
  {
    title: 'Investment Tips for Premium Real Estate',
    excerpt: 'Expert insights on making smart investments in the luxury real estate market for maximum returns.',
    date: 'Dec 5, 2023',
    readTime: '6 min read',
    category: 'Real Estate',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80',
  },
]

export default function Blog() {
  return (
    <section className="py-24 bg-gradient-to-br from-cream-50 to-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-terracotta-100 text-terracotta-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Insights
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Latest from Our Blog
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest trends, tips, and insights from the world of design and real estate.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100"
            >
              {/* Image */}
              <div className="aspect-[16/10] relative overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm text-terracotta-600 px-3 py-1 rounded-full text-sm font-semibold">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h3 className="font-serif text-xl font-bold text-gray-900 mb-3 group-hover:text-terracotta-600 transition-colors">
                  {post.title}
                </h3>

                <p className="text-gray-600 mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                <motion.button
                  whileHover={{ x: 5 }}
                  className="flex items-center space-x-2 text-terracotta-600 font-semibold group-hover:text-terracotta-700 transition-colors"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.article>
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
            View All Articles
          </button>
        </motion.div>
      </div>
    </section>
  )
}
