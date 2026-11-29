import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * 1. Directional Smooth Reveal Wrapper
 * Slides up and fades elements cleanly as they enter the browser viewport.
 */
export function ScrollReveal({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.215, 0.610, 0.355, 1.000], delay }}
    >
      {children}
    </motion.div>
  )
}

/**
 * 2. Cinematic Cinematic Parallax Image Wrapper
 * Tracks absolute container boundaries and gently scales/shifts the image 
 * relative to the user's scrollbar speed.
 */
export function ParallaxImage({ src, alt, className }) {
  const containerRef = useRef(null)
  
  // Track scroll position exclusively relative to this specific image frame component
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  // As the user scrolls, calculate subtle scaling and positioning transforms
  const scale = useTransform(scrollYProgress, [0, 1], [1.02, 1.15])
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"])

  return (
    <div 
      ref={containerRef} 
      className={`relative overflow-hidden select-none ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        style={{ scale, y }}
        className="w-full h-full object-cover"
      />
    </div>
  )
}