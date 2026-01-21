'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const colors = [
  { 
    name: 'Zümrüt Yeşili', 
    tones: ['#00A651', '#00C853', '#1B5E20'],
    image: '/images/premium marin boya seçenekleri/yeşil.webp' 
  },
  { 
    name: 'Gün Batımı Turuncusu', 
    tones: ['#FF6A00', '#FF9800', '#E65100'],
    image: '/images/premium marin boya seçenekleri/turuncu.webp' 
  },
  { 
    name: 'Koyu Kırmızı', 
    tones: ['#B80F0A', '#D32F2F', '#8B0000'],
    image: '/images/premium marin boya seçenekleri/kırmızı.webp' 
  },
  { 
    name: 'Gece Siyahı', 
    tones: ['#0A0A0A', '#2C2C2C', '#1C1C1C'],
    image: '/images/premium marin boya seçenekleri/siyah.webp' 
  },
  { 
    name: 'Derin Mavi', 
    tones: ['#002F6C', '#1565C0', '#0D47A1'],
    image: '/images/premium marin boya seçenekleri/mavi.webp' 
  },
  { 
    name: 'Asil Mor', 
    tones: ['#4B0082', '#7B1FA2', '#6A1B9A'],
    image: '/images/premium marin boya seçenekleri/mor.webp' 
  },
];

export default function ColorPalette() {
  return (
    <section id="colors" className="section-padding bg-white relative overflow-hidden">
      {/* Background & Decorative Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-summer-cream via-white to-summer-cream" />
        {/* Floating dots */}
        <div className="absolute top-32 left-[8%] w-3 h-3 bg-ocean-blue/25 rounded-full" />
        <div className="absolute top-48 left-[12%] w-2 h-2 bg-summer-orange/30 rounded-full" />
        <div className="absolute bottom-40 right-[15%] w-4 h-4 bg-summer-yellow/20 rounded-full" />
        <div className="absolute bottom-24 right-[8%] w-2 h-2 bg-ocean-blue/25 rounded-full" />
        {/* Soft center glow */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-ocean-blue/5 rounded-full blur-[180px]" />
        {/* Decorative lines */}
        <div className="absolute top-1/4 -left-10 w-24 h-px bg-gradient-to-r from-transparent to-summer-orange/20" />
        <div className="absolute bottom-1/3 -right-10 w-32 h-px bg-gradient-to-l from-transparent to-ocean-blue/20" />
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
            className="text-ocean-blue text-sm tracking-widest mb-4 inline-block font-semibold"
          >
            Kişiselleştirilebilir Üst Düzey Kaplama
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold mb-6 text-gray-800">
            Premium Marin <span className="ocean-text">Boya Seçenekleri</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Her renk, ileri seviye marin kaplama teknolojisi ile hazırlanır.
            Favori renginizin altındaki JetCar görünümünü keşfederek stilinizi su üzerinde imzanıza dönüştürün.
          </p>
        </motion.div>

        {/* Color Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {colors.map((color, index) => (
            <motion.div
              key={color.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: `0 0 40px ${color.tones[0]}50`,
              }}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* 3 Tone Color Background - Gradient */}
              <div 
                className="absolute inset-0 transition-transform duration-500 group-hover:scale-110"
                style={{ 
                  background: `linear-gradient(to right, ${color.tones[0]} 0%, ${color.tones[0]} 33.33%, ${color.tones[1]} 33.33%, ${color.tones[1]} 66.66%, ${color.tones[2]} 66.66%, ${color.tones[2]} 100%)`
                }}
              />

              {/* Car Image Overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <Image
                  src={color.image}
                  alt={color.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              </div>

              {/* Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Color Name & 3 Tone Dots */}
              <div className="absolute inset-0 flex flex-col items-center justify-end p-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3 }}
                  className="text-center"
                >
                  {/* 3 Tone Indicator Dots */}
                  <div className="flex justify-center gap-1.5 mb-2">
                    {color.tones.map((tone, toneIndex) => (
                      <div
                        key={toneIndex}
                        className="w-3 h-3 rounded-full border border-white/40 shadow-lg"
                        style={{ backgroundColor: tone }}
                      />
                    ))}
                  </div>
                  <p className="text-white text-xs md:text-sm font-medium drop-shadow-lg">
                    {color.name}
                  </p>
                </motion.div>
              </div>

              {/* Border */}
              <div
                className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-white/30 transition-colors duration-500"
              />
            </motion.div>
          ))}
        </div>

        {/* Color Customization CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <div className="bg-white/80 backdrop-blur-sm inline-block px-8 py-8 rounded-2xl border border-ocean-blue/20 shadow-lg max-w-2xl">
            <h3 className="text-2xl font-montserrat font-bold text-gray-800 mb-4">
              Hayalinizdeki JetCar&apos;ı Kurgulayın
            </h3>
            <p className="text-gray-600 mb-6">
              Özel renk kombinasyonları, desen kurguları ve kişiselleştirilmiş detaylarla 
              size özel bir JetCar tasarlayalım. Uzman ekibimiz hayallerinizi gerçeğe dönüştürmek için hazır.
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-ocean inline-block"
            >
              Bizimle İletişime Geçin
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
