import { motion } from 'framer-motion'

// ============================================================
// EDITABLE CONTENT - Update these values with your information
// ============================================================
const ABOUT_CONTENT = {
  // Edit your headline
  headline: "Designing digital experiences with purpose and precision",
  
  // Edit your subtitle/bio
  subtitle: "I'm a creative developer and designer focused on crafting beautiful, functional digital products. With expertise in both design and development, I bridge the gap between aesthetics and functionality.",
  
  // Upload your portrait image to Sanity and paste the URL here
  portraitImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop",
  
  // Your name for the bio section
  name: "Sidharth Shibu",
  
  // Edit your bio
  bio: "A passionate creative professional with a focus on building exceptional digital experiences. I combine design thinking with technical expertise to create solutions that are both beautiful and functional.",
  
  // Social media links - PASTE YOUR LINKS HERE
  socials: [
    { name: "Twitter", url: "https://twitter.com/yourhandle", icon: "𝕏" },
    { name: "Instagram", url: "https://instagram.com/yourhandle", icon: "📷" },
    { name: "LinkedIn", url: "https://linkedin.com/in/yourprofile", icon: "💼" },
    { name: "GitHub", url: "https://github.com/yourhandle", icon: "💻" }
  ]
}
// ============================================================

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen"
    >
      {/* Hero Section - EDIT HEADLINE & SUBTITLE */}
      <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-sm font-mono text-neutral-500 mb-6 tracking-widest uppercase">About</p>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-8 text-white leading-tight">
            {ABOUT_CONTENT.headline}
          </h1>
          <p className="max-w-2xl text-lg text-neutral-400 mb-8 leading-relaxed">
            {ABOUT_CONTENT.subtitle}
          </p>
        </motion.div>
      </div>

      {/* Personal Profile Section - EDIT IMAGE & BIO */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          {/* Portrait Image - Upload to Sanity and update ABOUT_CONTENT.portraitImage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-neutral-900 to-neutral-950 rounded-xl overflow-hidden border border-neutral-800 aspect-square">
              <img 
                src={ABOUT_CONTENT.portraitImage}
                alt={ABOUT_CONTENT.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white rounded-lg flex items-center justify-center text-black font-bold text-2xl opacity-80">
              ✨
            </div>
          </motion.div>

          {/* Bio & Social Links - EDIT BIO TEXT */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-sm font-mono text-neutral-500 mb-4 tracking-widest uppercase">Who I Am</p>
            <h2 className="text-3xl font-bold text-white mb-6">
              {ABOUT_CONTENT.name}
            </h2>
            <p className="text-lg text-neutral-400 mb-8 leading-relaxed">
              {ABOUT_CONTENT.bio}
            </p>

            {/* Social Links - UPDATE LINKS IN ABOUT_CONTENT.socials */}
            <div className="mb-8">
              <p className="text-sm font-mono text-neutral-500 mb-4 tracking-widest uppercase">Connect</p>
              <div className="flex flex-wrap gap-4">
                {ABOUT_CONTENT.socials.map((social, idx) => (
                  <a
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-neutral-900 hover:bg-white hover:text-black text-white border border-neutral-800 hover:border-white rounded-lg font-semibold transition-all duration-300 hover:-translate-y-1"
                  >
                    {social.icon} {social.name}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.section>
      </div>

      {/* Content Sections */}
      <div className="max-w-7xl mx-auto px-6 py-24 space-y-20">
        
        {/* Approach Section */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="mb-12">
            <p className="text-sm font-mono text-neutral-500 mb-4 tracking-widest uppercase">My Approach</p>
            <h2 className="text-4xl font-bold text-white mb-6">Philosophy & Process</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div 
              variants={itemVariants}
              className="bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-800 rounded-xl p-8"
            >
              <div className="text-3xl font-bold text-white mb-4">01</div>
              <h3 className="text-xl font-bold text-white mb-4">Research First</h3>
              <p className="text-neutral-400 leading-relaxed">
                I start every project by deeply understanding the problem, the audience, and the context. 
                Research informs strategy, and strategy guides design.
              </p>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-800 rounded-xl p-8"
            >
              <div className="text-3xl font-bold text-white mb-4">02</div>
              <h3 className="text-xl font-bold text-white mb-4">Thoughtful Design</h3>
              <p className="text-neutral-400 leading-relaxed">
                Clean aesthetics paired with intuitive interaction. Every design decision serves a purpose 
                and enhances the user experience.
              </p>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-800 rounded-xl p-8"
            >
              <div className="text-3xl font-bold text-white mb-4">03</div>
              <h3 className="text-xl font-bold text-white mb-4">Quality Code</h3>
              <p className="text-neutral-400 leading-relaxed">
                Scalable, maintainable, and performant. I write code that's not just functional, 
                but elegant and future-proof.
              </p>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-800 rounded-xl p-8"
            >
              <div className="text-3xl font-bold text-white mb-4">04</div>
              <h3 className="text-xl font-bold text-white mb-4">Iteration & Refinement</h3>
              <p className="text-neutral-400 leading-relaxed">
                Feedback shapes the work. I iterate continuously, refining until the solution is 
                truly exceptional.
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* Skills & Tech Stack */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="mb-12">
            <p className="text-sm font-mono text-neutral-500 mb-4 tracking-widest uppercase">Expertise</p>
            <h2 className="text-4xl font-bold text-white mb-6">Skills & Technologies</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div variants={itemVariants}>
              <h3 className="text-lg font-bold text-white mb-4">Design</h3>
              <ul className="space-y-2 text-neutral-400">
                <li>UI/UX Design</li>
                <li>Web Design</li>
                <li>Brand Identity</li>
                <li>Visual Design Systems</li>
              </ul>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h3 className="text-lg font-bold text-white mb-4">Frontend Development</h3>
              <ul className="space-y-2 text-neutral-400">
                <li>React & Next.js</li>
                <li>Tailwind CSS</li>
                <li>Framer Motion</li>
                <li>TypeScript</li>
              </ul>
            </motion.div>

            <motion.div variants={itemVariants}>
              <h3 className="text-lg font-bold text-white mb-4">Tools & Platforms</h3>
              <ul className="space-y-2 text-neutral-400">
                <li>Figma</li>
                <li>Sanity CMS</li>
                <li>Vite</li>
                <li>Git & GitHub</li>
              </ul>
            </motion.div>
          </div>
        </motion.section>

        {/* Call to Action */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-neutral-900 to-neutral-950 border border-neutral-800 rounded-xl p-12 md:p-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Let's create something amazing together
          </h2>
          <p className="text-neutral-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            Whether you have a specific project in mind or just want to explore possibilities, 
            I'd love to hear from you. Let's turn your vision into reality.
          </p>
          <a 
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-neutral-100 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
          >
            Get in Touch
          </a>
        </motion.section>
      </div>
    </motion.div>
  )
}