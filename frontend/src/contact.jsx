import { useForm, ValidationError } from '@formspree/react'
import { motion } from 'framer-motion'

export default function Contact() {
  const [state, handleSubmit] = useForm("https://formspree.io/f/xlgvbgak")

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

  if (state.succeeded) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen flex items-center justify-center px-6"
      >
        <div className="max-w-2xl w-full text-center">
          <div className="bg-gradient-to-br from-emerald-900/20 to-emerald-950/20 border border-emerald-800 rounded-xl p-12 md:p-16">
            <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-white mb-3">Message Sent Successfully</h2>
            <p className="text-neutral-400 mb-8 leading-relaxed">
              Thank you for reaching out! I'll get back to you as soon as possible. I typically respond within 24 hours.
            </p>
            <a 
              href="/"
              className="inline-block px-6 py-3 bg-white text-black font-bold rounded-lg hover:bg-neutral-100 transition-all duration-300"
            >
              Back to Home
            </a>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen"
    >
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm font-mono text-neutral-500 mb-6 tracking-widest uppercase">Get in Touch</p>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-8 text-white leading-tight">
            Let's talk about<br />
            your next project
          </h1>
          <p className="max-w-2xl text-lg text-neutral-400">
            Have a project in mind? Or just want to chat about design, development, or anything creative? 
            Feel free to reach out—I'd love to hear from you.
          </p>
        </motion.div>
      </div>

      {/* Contact Section */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Contact Info */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-1 space-y-8"
          >
            <motion.div variants={itemVariants}>
              <p className="text-sm font-mono text-neutral-500 mb-2 tracking-widest uppercase">Email</p>
              <a href="mailto:your@email.com" className="text-white text-lg hover:text-neutral-300 transition-colors break-all">
                your@email.com
              </a>
            </motion.div>

            <motion.div variants={itemVariants}>
              <p className="text-sm font-mono text-neutral-500 mb-2 tracking-widest uppercase">Phone</p>
              <a href="tel:+1234567890" className="text-white text-lg hover:text-neutral-300 transition-colors">
                +1 (234) 567-890
              </a>
            </motion.div>

            <motion.div variants={itemVariants}>
              <p className="text-sm font-mono text-neutral-500 mb-2 tracking-widest uppercase">Follow</p>
              <div className="space-y-2">
                <a href="#" className="block text-white hover:text-neutral-300 transition-colors">Twitter</a>
                <a href="#" className="block text-white hover:text-neutral-300 transition-colors">Instagram</a>
                <a href="#" className="block text-white hover:text-neutral-300 transition-colors">LinkedIn</a>
              </div>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="bg-neutral-900 rounded-lg border border-neutral-800 p-6 hidden lg:block"
            >
              <p className="text-sm text-neutral-400">
                <strong className="text-white">Response time:</strong> Usually within 24 hours
              </p>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.form 
            onSubmit={handleSubmit}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-2 bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-800 rounded-xl p-10 md:p-12"
          >
            <div className="space-y-8">
              {/* Name Field */}
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-mono text-neutral-300 mb-3 tracking-widest uppercase">
                  Full Name
                </label>
                <input 
                  id="name"
                  type="text" 
                  name="name"
                  required
                  placeholder="John Doe"
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all duration-300"
                />
                <ValidationError prefix="Name" field="name" errors={state.errors} className="text-red-400 text-sm mt-1" />
              </motion.div>

              {/* Email Field */}
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-mono text-neutral-300 mb-3 tracking-widest uppercase">
                  Email Address
                </label>
                <input 
                  id="email"
                  type="email" 
                  name="email"
                  required
                  placeholder="john@example.com"
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all duration-300"
                />
                <ValidationError prefix="Email" field="email" errors={state.errors} className="text-red-400 text-sm mt-1" />
              </motion.div>

              {/* Subject Field */}
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-mono text-neutral-300 mb-3 tracking-widest uppercase">
                  Subject
                </label>
                <input 
                  id="subject"
                  type="text" 
                  name="subject"
                  placeholder="What is this about?"
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all duration-300"
                />
              </motion.div>

              {/* Message Field */}
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-mono text-neutral-300 mb-3 tracking-widest uppercase">
                  Message
                </label>
                <textarea 
                  id="message"
                  name="message"
                  rows="5"
                  required
                  placeholder="Tell me about your project or inquiry..."
                  className="w-full bg-neutral-950 border border-neutral-700 rounded-lg px-4 py-3 text-white placeholder-neutral-600 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all duration-300 resize-none"
                ></textarea>
                <ValidationError prefix="Message" field="message" errors={state.errors} className="text-red-400 text-sm mt-1" />
              </motion.div>

              {/* Submit Button */}
              <motion.button 
                variants={itemVariants}
                type="submit"
                disabled={state.submitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-white text-black font-bold py-4 rounded-lg hover:bg-neutral-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 uppercase tracking-widest"
              >
                {state.submitting ? 'Sending...' : 'Send Message'}
              </motion.button>

              <motion.p 
                variants={itemVariants}
                className="text-xs text-neutral-500 text-center"
              >
                I'll respond to your message within 24 hours. No spam, ever.
              </motion.p>
            </div>
          </motion.form>
        </div>
      </div>
    </motion.div>
  )
}