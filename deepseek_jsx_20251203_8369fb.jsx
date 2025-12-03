// src/components/Gallery.jsx
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const Gallery = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedImage, setSelectedImage] = useState(null)

  // Replace these placeholder images with actual salon photos
  const images = [
    "https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1605497788044-5a32c7078486?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-4.0.3&auto=format&fit=crop&w-800&q=80",
    "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1560743641-3914f2c45636?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  ]

  const categories = ['All', 'Interior', 'Services', 'Results', 'Events']

  const openImage = (index) => {
    setSelectedImage(index)
    document.body.style.overflow = 'hidden'
  }

  const closeImage = () => {
    setSelectedImage(null)
    document.body.style.overflow = 'auto'
  }

  const navigateImage = (direction) => {
    if (selectedImage === null) return
    const newIndex = selectedImage + direction
    if (newIndex >= 0 && newIndex < images.length) {
      setSelectedImage(newIndex)
    }
  }

  return (
    <section id="gallery" ref={ref} className="section-padding bg-nordic-beige">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Our Visual Journey</h2>
          <p className="text-nordic-grey max-w-3xl mx-auto text-lg mb-8">
            Step into our serene Nordic-inspired space and witness 
            the artistry of our beauty treatments.
          </p>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category, index) => (
              <button
                key={index}
                className="px-5 py-2 rounded-full bg-white text-nordic-charcoal 
                         hover:bg-nordic-gold hover:text-white transition-all duration-300 
                         shadow-sm hover:shadow-md"
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Masonry Grid Gallery */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="break-inside-avoid cursor-pointer group"
              onClick={() => openImage(index)}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-lg">
                <img
                  src={src}
                  alt={`Salon gallery ${index + 1}`}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/90 backdrop-blur-sm p-4 rounded-full">
                    <svg className="w-6 h-6 text-nordic-charcoal" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={closeImage}
        >
          <button
            onClick={closeImage}
            className="absolute top-6 right-6 text-white hover:text-nordic-gold transition-colors"
          >
            <X size={32} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              navigateImage(-1)
            }}
            className="absolute left-6 top-1/2 -translate-y-1/2 text-white hover:text-nordic-gold transition-colors"
            disabled={selectedImage === 0}
          >
            <ChevronLeft size={40} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              navigateImage(1)
            }}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-white hover:text-nordic-gold transition-colors"
            disabled={selectedImage === images.length - 1}
          >
            <ChevronRight size={40} />
          </button>

          <div className="max-w-4xl max-h-[80vh]" onClick={(e) => e.stopPropagation()}>
            <img
              src={images[selectedImage]}
              alt={`Selected ${selectedImage + 1}`}
              className="w-full h-full object-contain rounded-lg"
            />
            <div className="text-white text-center mt-4">
              {selectedImage + 1} / {images.length}
            </div>
          </div>
        </motion.div>
      )}
    </section>
  )
}

export default Gallery