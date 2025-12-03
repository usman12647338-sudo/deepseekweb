// src/components/Footer.jsx
import React from 'react'
import { motion } from 'framer-motion'
import { 
  Instagram, 
  Facebook, 
  Pinterest, 
  Youtube,
  Heart
} from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: <Instagram size={20} />, label: "Instagram", href: "#" },
    { icon: <Facebook size={20} />, label: "Facebook", href: "#" },
    { icon: <Pinterest size={20} />, label: "Pinterest", href: "#" },
    { icon: <Youtube size={20} />, label: "YouTube", href: "#" }
  ]

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Packages", href: "#packages" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" }
  ]

  const serviceLinks = [
    { label: "Hair Styling", href: "#" },
    { label: "Makeup Artistry", href: "#" },
    { label: "Facial Treatments", href: "#" },
    { label: "Skin Care", href: "#" },
    { label: "Nail Care", href: "#" }
  ]

  return (
    <footer className="bg-nordic-charcoal text-white pt-16 pb-8">
      <div className="container-narrow px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <motion.a
              href="#home"
              whileHover={{ scale: 1.05 }}
              className="text-3xl font-serif font-semibold inline-block mb-6"
            >
              XZY <span className="text-nordic-gold">Salo</span>
            </motion.a>
            <p className="text-nordic-grey-light mb-6">
              Nordic-inspired beauty salon offering minimalist, 
              elegant treatments in a serene environment.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center 
                           hover:bg-nordic-gold transition-all duration-300"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-serif font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-nordic-grey-light hover:text-nordic-gold transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-serif font-semibold mb-6">Our Services</h3>
            <ul className="space-y-3">
              {serviceLinks.map((service, index) => (
                <li key={index}>
                  <a
                    href={service.href}
                    className="text-nordic-grey-light hover:text-nordic-gold transition-colors duration-300"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-serif font-semibold mb-6">Stay Updated</h3>
            <p className="text-nordic-grey-light mb-4">
              Subscribe for beauty tips and exclusive offers.
            </p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 
                         rounded-none text-white placeholder:text-nordic-grey-light
                         focus:outline-none focus:border-nordic-gold"
              />
              <button
                type="submit"
                className="w-full py-3 bg-nordic-gold text-white font-medium 
                         hover:bg-white hover:text-nordic-charcoal transition-all duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-nordic-grey-light text-sm">
              © {currentYear} XZY Salo. All rights reserved.
            </p>
            
            <div className="flex gap-6 text-sm">
              <a
                href="#"
                className="text-nordic-grey-light hover:text-nordic-gold transition-colors duration-300"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-nordic-grey-light hover:text-nordic-gold transition-colors duration-300"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-nordic-grey-light hover:text-nordic-gold transition-colors duration-300"
              >
                Cookies
              </a>
            </div>
          </div>

          <div className="text-center mt-8">
            <p className="text-nordic-grey-light text-sm flex items-center justify-center gap-1">
              Made with <Heart className="text-nordic-gold" size={14} /> in Helsinki
            </p>
            <p className="text-nordic-grey-light text-xs mt-2">
              {/* REPLACE with actual business registration info */}
              Business ID: 1234567-8 | VAT: FI12345678
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer