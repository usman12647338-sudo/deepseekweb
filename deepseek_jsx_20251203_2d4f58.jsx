// src/components/Contact.jsx
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle,
  Calendar,
  User,
  Sparkles
} from 'lucide-react'

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log('Booking submitted:', formData)
    alert('Thank you for your booking request! We will contact you shortly.')
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      date: '',
      message: ''
    })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const contactInfo = [
    {
      icon: <MapPin className="text-nordic-gold" size={24} />,
      title: "Visit Us",
      details: ["123 Serenity Street", "Nordic District, Helsinki 00100"],
      link: "#"
    },
    {
      icon: <Phone className="text-nordic-gold" size={24} />,
      title: "Call Us",
      details: ["+358 12 345 6789", "Mon-Fri: 9am-7pm"],
      link: "tel:+358123456789"
    },
    {
      icon: <Mail className="text-nordic-gold" size={24} />,
      title: "Email Us",
      details: ["info@xzysalo.com", "bookings@xzysalo.com"],
      link: "mailto:info@xzysalo.com"
    },
    {
      icon: <MessageCircle className="text-nordic-gold" size={24} />,
      title: "WhatsApp",
      details: ["+358 12 345 6789", "Quick responses"],
      link: "https://wa.me/358123456789"
    }
  ]

  const openingHours = [
    { day: "Monday - Friday", hours: "9:00 AM - 7:00 PM" },
    { day: "Saturday", hours: "10:00 AM - 6:00 PM" },
    { day: "Sunday", hours: "11:00 AM - 5:00 PM" }
  ]

  return (
    <section id="contact" ref={ref} className="section-padding">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-nordic-gold/10 text-nordic-gold px-4 py-2 rounded-full mb-6">
            <Sparkles size={16} />
            <span className="text-sm font-medium">Book Your Experience</span>
          </div>
          
          <h2 className="section-title">Visit XZY Salo</h2>
          <p className="text-nordic-grey max-w-3xl mx-auto text-lg">
            Experience Nordic beauty in our serene sanctuary. 
            Book your appointment or visit us today.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="grid sm:grid-cols-2 gap-6 mb-12">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-2xl shadow-lg card-hover border border-nordic-grey-light"
                >
                  <div className="w-12 h-12 rounded-full bg-nordic-gold-light flex items-center justify-center mb-4">
                    {info.icon}
                  </div>
                  <h3 className="text-lg font-serif font-semibold mb-2">{info.title}</h3>
                  {info.details.map((detail, idx) => (
                    <p key={idx} className="text-nordic-grey">{detail}</p>
                  ))}
                  <a
                    href={info.link}
                    className="inline-block mt-4 text-nordic-gold hover:text-nordic-charcoal font-medium"
                  >
                    Contact →
                  </a>
                </div>
              ))}
            </div>

            {/* Opening Hours */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-nordic-grey-light">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="text-nordic-gold" size={24} />
                <h3 className="text-xl font-serif font-semibold">Opening Hours</h3>
              </div>
              
              <div className="space-y-4">
                {openingHours.map((time, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center pb-4 border-b border-nordic-grey-light last:border-0"
                  >
                    <span className="text-nordic-charcoal font-medium">{time.day}</span>
                    <span className="text-nordic-gold font-semibold">{time.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="glassmorphism p-8 rounded-2xl backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="text-nordic-gold" size={24} />
                <h3 className="text-2xl font-serif font-semibold">Book Appointment</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-nordic-charcoal mb-2">
                      <User size={16} className="inline mr-2" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="input-field"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-nordic-charcoal mb-2">
                      <Mail size={16} className="inline mr-2" />
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="input-field"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-nordic-charcoal mb-2">
                      <Phone size={16} className="inline mr-2" />
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="input-field"
                      placeholder="+358 12 345 6789"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-nordic-charcoal mb-2">
                      <Calendar size={16} className="inline mr-2" />
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-nordic-charcoal mb-2">
                    Service Interested In *
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="input-field"
                  >
                    <option value="">Select a service</option>
                    <option value="hair">Hair Styling</option>
                    <option value="makeup">Makeup Artistry</option>
                    <option value="facial">Facial Treatments</option>
                    <option value="skincare">Skin Care</option>
                    <option value="nails">Nail Care</option>
                    <option value="package">Beauty Package</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-nordic-charcoal mb-2">
                    Additional Notes
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="input-field"
                    placeholder="Tell us about your beauty goals or special requests..."
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full btn-primary flex items-center justify-center gap-2"
                >
                  <Calendar size={20} />
                  Book My Appointment
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact