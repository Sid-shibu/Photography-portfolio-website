import { useState, useEffect } from 'react'
import { client, urlFor } from './sanityClient'
import { motion, AnimatePresence } from 'framer-motion'

export default function Blog() {
  const [posts, setPosts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')

  useEffect(() => {
    client.fetch('*[_type == "post"] | order(publishedAt desc)').then((data) => {
      setPosts(data)
    })
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  const categories = ['all', ...new Set(posts.map(p => p.category).filter(Boolean))]

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen"
    >
      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm font-mono text-neutral-500 mb-6 tracking-widest uppercase">Blog & Insights</p>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-8 text-white leading-tight">
            Thoughts, stories, and learnings
          </h1>
          <p className="max-w-2xl text-lg text-neutral-400">
            Explorations into design, development, and the creative process
          </p>
        </motion.div>
      </div>

      {/* Blog Posts Section */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        {posts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-neutral-500 mb-4">No blog posts yet</p>
            <p className="text-neutral-600 text-sm">Check back soon for insights and stories</p>
          </motion.div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {posts.map((post, index) => (
              <motion.article 
                key={index} 
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="group cursor-pointer"
              >
                <div className="bg-neutral-900 rounded-xl overflow-hidden border border-neutral-800 hover:border-neutral-700 transition-all duration-500 flex flex-col md:flex-row"
                >
                  {/* Image */}
                  <div className="md:w-1/3 aspect-video md:aspect-auto overflow-hidden bg-gradient-to-br from-neutral-800 to-neutral-900">
                    {post.mainImage && (
                      <img 
                        src={urlFor(post.mainImage).width(400).height(300).url()} 
                        alt={post.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 p-8 md:p-10 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-xs font-mono text-neutral-500 tracking-widest uppercase">
                          {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('en-US', { 
                            year: 'numeric', 
                            month: 'short', 
                            day: 'numeric' 
                          }) : 'Unpublished'}
                        </span>
                        {post.category && (
                          <span className="px-3 py-1 bg-neutral-800 rounded-full text-xs text-neutral-300">
                            {post.category}
                          </span>
                        )}
                        {post.readTime && (
                          <span className="text-xs text-neutral-500">
                            {post.readTime} min read
                          </span>
                        )}
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-neutral-300 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-neutral-400 leading-relaxed mb-6">
                        {post.excerpt || post.description}
                      </p>
                    </div>
                    <div className="flex items-center text-white font-semibold group-hover:gap-2 transition-all duration-300">
                      <span>Read Article</span>
                      <span className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}