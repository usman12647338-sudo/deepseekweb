// src/components/Services.jsx
import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { 
  Scissors, 
  Palette, 
  Sparkles, 
  Droplets, 
  HeartHandshake,
  Gem
} from 'lucide-react'

const Services = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const services = [
    {
      icon: <Scissors size={28} />,
      title: "Hair Styling",
      description: "Precision cuts, coloring, and styling with Nordic minimalism",
      price: "From $85"
    },
    {
      icon: <Palette size={28} />,
      title: "Makeup Artistry",
      description: "Natural, elegant makeup for any occasion",
      price: "From $65"
    },
    {
      icon: <Sparkles size={28} />,
      title: "Facial Treatments",
      description: "Rejuvenating facials with organic ingredients",
      price: "From $95"
    },
    {
      icon: <Droplets size={28} />,
      title: "Skin Care",
      description: "Advanced skincare solutions for radiant complexion",
      price: "From $120"
    },
    {
      icon: <Gem size={28} />,
      title: "Nail Care",
      description: "Manicures & pedicures with premium products",
      price: "From $45"
    },
    {
      icon: <HeartHandshake size={28} />,
      title: "Wellness",
      description: "Massage and relaxation therapies",
      price: "From $110"
    }
  ]

  return (
    <section id="services" ref={ref} className="section-padding">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Our Signature Services</h2>
          <p className="text-nordic-grey max-w-3xl mx-auto text-lg">
            Experience our curated selection of premium beauty treatments, 
            each designed with Scandinavian attention to detail and quality.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group bg-white p-6 rounded-2xl shadow-lg card-hover border border-nordic-grey-light"
            >
              <div className="w-14 h-14 rounded-full bg-nordic-gold-light flex items-center justify-center mb-6 group-hover:bg-nordic-gold transition-colors duration-300">
                <div className="text-nordic-gold group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
              </div>
              
              <h3 className="text-xl font-serif font-semibold mb-3">{service.title}</h3>
              <p className="text-nordic-grey mb-4">{service.description}</p>
              
              <div className="flex items-center justify-between mt-6">
                <span className="text-nordic-gold font-semibold">{service.price}</span>
                <button className="text-nordic-charcoal hover:text-nordic-gold font-medium flex items-center gap-1 group">
                  Learn More
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services