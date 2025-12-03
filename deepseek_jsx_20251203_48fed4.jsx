// src/components/Packages.jsx
import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Check, Star, Crown, Sparkles as SparklesIcon } from 'lucide-react'

const Packages = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const packages = [
    {
      name: "Glow Package",
      description: "Radiant skin essentials",
      price: "$189",
      duration: "2 hours",
      popular: false,
      features: [
        "Custom Facial Treatment",
        "Eyebrow Shaping",
        "Express Manicure",
        "Hand Massage",
        "Skin Consultation"
      ]
    },
    {
      name: "Hair Treatment",
      description: "Complete hair transformation",
      price: "$249",
      duration: "3 hours",
      popular: false,
      features: [
        "Precision Haircut",
        "Deep Conditioning",
        "Scalp Treatment",
        "Blowout & Styling",
        "Product Samples"
      ]
    },
    {
      name: "Bridal Package",
      description: "Complete bridal experience",
      price: "$499",
      duration: "Full Day",
      popular: true,
      features: [
        "Bridal Hair & Makeup",
        "Luxury Manicure & Pedicure",
        "Pre-wedding Facial",
        "Trial Session",
        "Day-of Coordination",
        "Emergency Touch-up Kit"
      ]
    }
  ]

  return (
    <section id="packages" ref={ref} className="section-padding bg-nordic-beige">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-title">Curated Beauty Packages</h2>
          <p className="text-nordic-grey max-w-3xl mx-auto text-lg">
            Our thoughtfully designed packages combine multiple services 
            for a complete beauty experience at special value.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: pkg.popular ? 1.03 : 1.02 }}
              className={`relative bg-white rounded-2xl shadow-xl overflow-hidden card-hover ${
                pkg.popular ? 'border-2 border-nordic-gold' : 'border border-nordic-grey-light'
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 right-0 bg-nordic-gold text-white px-4 py-1 text-sm font-medium">
                  <div className="flex items-center gap-1">
                    <Star size={14} fill="white" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="p-8">
                <div className="flex items-center gap-2 mb-2">
                  {pkg.popular ? (
                    <Crown className="text-nordic-gold" size={20} />
                  ) : (
                    <SparklesIcon className="text-nordic-gold" size={20} />
                  )}
                  <h3 className="text-2xl font-serif font-semibold">{pkg.name}</h3>
                </div>
                
                <p className="text-nordic-grey mb-6">{pkg.description}</p>
                
                <div className="mb-8">
                  <div className="text-4xl font-serif font-semibold text-nordic-gold mb-1">
                    {pkg.price}
                  </div>
                  <div className="text-nordic-grey text-sm">{pkg.duration} session</div>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <Check className="text-nordic-gold" size={18} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-3 font-medium transition-all duration-300 ${
                  pkg.popular 
                    ? 'btn-primary' 
                    : 'bg-nordic-charcoal text-white hover:bg-nordic-gold'
                }`}>
                  Book This Package
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Packages