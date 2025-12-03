// src/components/VideoSection.jsx
import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Play, Star, Quote } from 'lucide-react'

const VideoSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const testimonials = [
    {
      text: "The most serene beauty experience I've ever had. Nordic minimalism at its finest.",
      author: "Sarah M.",
      role: "Regular Client"
    },
    {
      text: "Their attention to detail is remarkable. Every visit feels like a luxury retreat.",
      author: "Emma L.",
      role: "Bridal Client"
    },
    {
      text: "Pure relaxation from the moment you step in. The gold standard of beauty salons.",
      author: "Jessica T.",
      role: "Wellness Enthusiast"
    }
  ]

  return (
    <section ref={ref} className="section-padding">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Experience XZY Salo</h2>
          <p className="text-nordic-grey max-w-3xl mx-auto text-lg">
            Discover what makes our Nordic-inspired salon unique through 
            our clients' experiences.
          </p>
        </motion.div>

        {/* Promo Video */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="relative rounded-2xl overflow-hidden mb-16"
        >
          <div className="aspect-video bg-gradient-to-br from-nordic-gold-light to-nordic-beige relative">
            {/* Video Placeholder - REPLACE with actual salon video */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <button className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-4 mx-auto hover:scale-110 transition-transform duration-300">
                  <Play className="text-white" size={32} fill="white" />
                </button>
                <p className="text-white text-lg font-medium">Watch Our Story</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg card-hover border border-nordic-grey-light"
            >
              <Quote className="text-nordic-gold-light mb-4" size={32} />
              
              <p className="text-nordic-grey italic mb-6">{testimonial.text}</p>
              
              <div className="flex items-center gap-2 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-nordic-gold" size={16} fill="#D4AF73" />
                ))}
              </div>
              
              <div>
                <div className="font-semibold text-nordic-charcoal">{testimonial.author}</div>
                <div className="text-sm text-nordic-grey">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default VideoSection