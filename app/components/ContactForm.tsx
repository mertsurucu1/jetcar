'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ContactForm() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Form will be handled by FormSubmit
  };



  return (
    <section id="contact" className="section-padding bg-summer-cream relative overflow-hidden">
      {/* Background & Decorative Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-t from-summer-cream via-white/50 to-summer-cream" />
        {/* Bottom glow */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[700px] h-[350px] bg-ocean-blue/6 rounded-full blur-[180px]" />
        {/* Floating dots */}
        <div className="absolute top-24 right-[10%] w-4 h-4 bg-ocean-blue/15 rounded-full" />
        <div className="absolute top-40 right-[20%] w-2 h-2 bg-summer-orange/20 rounded-full" />
        <div className="absolute bottom-32 left-[8%] w-3 h-3 border border-ocean-blue/15 rounded-full" />
        <div className="absolute bottom-48 left-[15%] w-2 h-2 bg-summer-yellow/20 rounded-full" />
        {/* Corner accents */}
        <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-summer-orange/5 to-transparent" />
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-ocean-blue/5 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-summer-orange text-sm tracking-widest mb-4 inline-block font-semibold"
          >
            Bizimle İletişime Geçin
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold mb-6 text-gray-800">
            Bize <span className="summer-text">Ulaşın</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            JetCar deneyimine hazır mısınız? Sorularınız, test sürüşü talepleri veya
            merak ettikleriniz için ekibimizle iletişime geçin.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-full"
          >
            <form
              action="https://formsubmit.co/info@lgmarinepro.com"
              method="POST"
              onSubmit={handleSubmit}
              className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl h-full flex flex-col shadow-lg border border-ocean-blue/10"
            >
              {/* Hidden FormSubmit fields */}
              <input type="hidden" name="_subject" value="Yeni JetCar Sorgusu" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />

              <div className="space-y-6 flex-1 flex flex-col">
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Adınız Soyadınız
                  </label>
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-summer-cream/50 border border-ocean-blue/20 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:border-summer-orange/50 transition-colors"
                    placeholder="Adınızı girin"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    E-posta Adresi
                  </label>
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    type="email"
                    id="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-summer-cream/50 border border-ocean-blue/20 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:border-summer-orange/50 transition-colors"
                    placeholder="E-posta adresinizi girin"
                  />
                </div>

                {/* Phone Field */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Telefon
                  </label>
                  <motion.input
                    whileFocus={{ scale: 1.01 }}
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 bg-summer-cream/50 border border-ocean-blue/20 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:border-summer-orange/50 transition-colors"
                    placeholder="+90 (5XX) XXX XX XX"
                  />
                </div>

                {/* Message Field */}
                <div className="flex-1 flex flex-col">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Mesajınız
                  </label>
                  <motion.textarea
                    whileFocus={{ scale: 1.01 }}
                    id="message"
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full flex-1 px-4 py-3 bg-summer-cream/50 border border-ocean-blue/20 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:border-summer-orange/50 transition-colors resize-none"
                    placeholder="JetCar ile ilgili sorularınızı yazın..."
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-summer py-4 flex items-center justify-center space-x-2 disabled:opacity-50 mt-auto"
                >
                  <span>{isSubmitting ? 'Gönderiliyor...' : 'Mesaj Gönder'}</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </motion.button>
              </div>
            </form>
          </motion.div>

          {/* Contact Info & Social */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8 h-full flex flex-col"
          >
            {/* Info Cards */}
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-ocean-blue/10">
              <h3 className="text-xl font-montserrat font-bold mb-6 summer-text">İletişim Bilgileri</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-summer-orange/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-summer-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">Adres</h4>
                    <p className="text-gray-600">Akçaalan mah. 4117 Sk. No:6 Serik/Antalya</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-summer-orange/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-summer-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">E-posta</h4>
                    <p className="text-gray-600">info@lgmarinepro.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-summer-orange/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-summer-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800">Telefon</h4>
                    <p className="text-gray-600">0532 678 4860<br />+90 (541) 237 38 36</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Instagram Section */}
            <div className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 p-8 rounded-2xl shadow-lg relative overflow-hidden flex-1">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/20 rounded-full translate-y-1/2 -translate-x-1/2" />
              </div>

              <div className="relative z-10 flex flex-col items-center text-center h-full justify-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="mb-4"
                >
                  <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </motion.div>

                <h3 className="text-2xl font-exo font-bold text-white mb-2">Bizi Takip Edin</h3>
                <p className="text-white/80 font-poppins mb-6 text-sm">En yeni modeller ve özel içerikler için</p>

                <a
                  href="https://www.instagram.com/lgmarine_official/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-white text-gray-800 px-6 py-3 rounded-full font-semibold font-poppins hover:shadow-lg transition-all"
                  style={{ display: 'inline-flex', transition: 'transform 0.2s' }}
                  onMouseOver={e => (e.currentTarget.style.transform = 'scale(1.05)')}
                  onMouseOut={e => (e.currentTarget.style.transform = 'scale(1)')}
                >
                  <span>@lgmarine_official</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
