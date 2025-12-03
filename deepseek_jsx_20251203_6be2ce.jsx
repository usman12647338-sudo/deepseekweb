// src/components/About.jsx
import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Leaf, Heart, Sparkles } from 'lucide-react'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const features = [
    {
      icon: <Leaf className="text-nordic-gold" size={24} />,
      title: "Natural Ingredients",
      description: "Pure Nordic botanicals for gentle, effective treatments"
    },
    {
      icon: <Heart className="text-nordic-gold" size={24} />,
      title: "Personalized Care",
      description: "Tailored experiences for every individual need"
    },
    {
      icon: <Sparkles className="text-nordic-gold" size={24} />,
      title: "Luxury Experience",
      description: "Premium services in a serene, minimalist environment"
    }
  ]

  return (
    <section id="about" ref={ref} className="section-padding bg-nordic-beige">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Nordic Beauty Philosophy</h2>
          <p className="text-nordic-grey max-w-3xl mx-auto text-lg">
            At XZY Salo, we embrace the Scandinavian ethos of simplicity, 
            quality, and harmony with nature. Our approach combines 
            time-honored techniques with modern innovation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-lg card-hover"
            >
              <div className="w-14 h-14 rounded-full bg-nordic-gold-light flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-serif font-semibold mb-4">{feature.title}</h3>
              <p className="text-nordic-grey">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          {[
            { value: "500+", label: "Happy Clients" },
            { value: "50+", label: "Services" },
            { value: "15", label: "Experts" },
            { value: "5★", label: "Rating" }
          ].map((stat, index) => (
            <div key={index}>
              <div className="text-3xl md:text-4xl font-serif font-semibold text-nordic-gold mb-2">
                {stat.value}
              </div>
              <div className="text-nordic-grey">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default About