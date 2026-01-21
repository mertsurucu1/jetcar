'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import EditionPopup from './EditionPopup';


const goldPopupData = {
  name: 'Gold Premium Series',
  subtitle: 'Krom Kaplama Tasarım Serileri',
  image: '/images/gold/goldenpremiumMain.webp',
  description:
    "JetCar'ın en seçkin koleksiyonu olan Gold Premium Series, özel altın kaplama detayları ve krom kaplama tasarımıyla benzersiz bir prestij sunar. Her araç, el işçiliğiyle üretilmiş koleksiyon değeri taşıyan bir sanat eseridir. Özel altın kaplama detayları ve premium materyallerle benzersiz bir deneyim sunar.",
  features: [],
  color: '#FFD700',
  gallery: [
    '/images/gold premium series/Gemini_Generated_Image_84ymkg84ymkg84ym.webp',
    '/images/gold premium series/Golden_Jetcar_Gala_Showroom.webp',
    '/images/gold premium series/Golden_Jetcar_Showroom_Macro_Detail.webp',
    '/images/gold premium series/Golden_Jetcar_Showroom_Macro_Detail1.webp',
    '/images/gold premium series/ç.webp',
    '/images/gold premium series/ö.webp',
  ],
};

const goldModels = [
  {
    name: 'Pure Gold',
    description: 'Saf altının göz kamaştırıcı parlaklığıyla oluşturulmuş ikon model.',
    image: '/images/gold/pure.webp',
    color: '#FFD700'
  },
  {
    name: 'Bronze Gold',
    description: 'Sıcak bronz tonlarının altın dokusuyla birleştiği sofistike tasarım.',
    image: '/images/gold/bronze.webp',
    color: '#CD7F32'
  },
  {
    name: 'Deep Amber',
    description: 'Derin amber yansımalarıyla dramatik ve karizmatik bir görünüm.',
    image: '/images/gold/deep.webp',
    color: '#FF8C00'
  },
];

export default function GoldSeries() {
  const [showPopup, setShowPopup] = useState(false);
  return (
    <>
      <section id="gold-series" className="section-padding relative overflow-hidden">
        {/* Premium Gold Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-jet-black via-shadow-black to-jet-black" />
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-500 blur-[150px] rounded-full" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-600 blur-[150px] rounded-full" />
          </div>
        </div>

        {/* Gold Pattern Overlay */}
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="gold-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M30 0L60 30L30 60L0 30Z" fill="none" stroke="#D4AF37" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#gold-pattern)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header - En Üstte Ortalı */}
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
              transition={{ delay: 0.3 }}
              className="text-yellow-500 text-sm tracking-widest font-poppins mb-4 inline-block"
            >
              The Pinnacle of Luxury
            </motion.span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-exo font-bold mb-6">
              <span className="gold-text">Gold Premium Series</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg font-poppins">
              JetCar&apos;ın en seçkin koleksiyonu olan Gold Premium Series, özel altın kaplama detayları ve krom kaplama tasarımıyla benzersiz bir prestij sunar.
            </p>
          </motion.div>

          {/* Hero Section - Sol Görsel, Sağ Yazı */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Sol - Görsel */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
                <Image
                  src="/images/gold/goldenpremiumMain.webp"
                  alt="Gold Premium Series"
                  fill
                  className="object-cover"
                />
                {/* Gold Glow Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-yellow-500/20 via-transparent to-yellow-600/10" />

                {/* Premium Badge */}
                <div className="absolute top-6 left-6 px-4 py-2 bg-black/60 backdrop-blur-sm rounded-full border border-yellow-500/50">
                  <span className="text-sm font-exo font-semibold gold-text">Premium Collection</span>
                </div>
              </div>

              {/* Floating Gold Frame */}
              <div className="absolute -inset-4 border-2 border-yellow-500/20 rounded-3xl -z-10" />
              <motion.div
                animate={{ rotate: [0, 1, 0, -1, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -inset-8 border border-yellow-500/10 rounded-3xl -z-20"
              />
            </motion.div>

            {/* Sağ - Yazı */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <p className="text-gray-400 text-lg font-poppins leading-relaxed max-w-lg">
                Her araç, el işçiliğiyle üretilmiş koleksiyon değeri taşıyan bir sanat eseridir.
                Özel altın kaplama detayları ve premium materyallerle benzersiz bir deneyim sunar.
              </p>

              {/* VIP Slogan */}
              <div className="pt-6 border-t border-yellow-500/20">
                <p className="text-xl md:text-2xl font-exo italic gold-text">
                  &quot;Limited to the Few. Made for the Exceptional.&quot;
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-gold mt-4"
                onClick={() => setShowPopup(true)}
              >
                Koleksiyonu Keşfet
              </motion.button>
            </motion.div>
          </div>

          {/* Alt - 3 Model Kartı */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-10"
            >
              <h3 className="text-2xl md:text-3xl font-exo font-bold text-white">
                Imperial <span className="gold-text">Gold Series</span>
              </h3>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {goldModels.map((model, index) => (
                <motion.div
                  key={model.name}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  whileHover={{ y: -10 }}
                  className="group relative cursor-pointer"
                >
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                    {/* Hover Glow */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
                      style={{ background: `linear-gradient(135deg, ${model.color}30, transparent)` }}
                    />

                    <Image
                      src={model.image}
                      alt={model.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                      <h4 className="text-2xl font-exo font-bold mb-1" style={{ color: model.color }}>
                        {model.name}
                      </h4>
                      <p className="text-gray-400 text-sm font-poppins">{model.description}</p>
                      <motion.div
                        className="h-0.5 mt-3"
                        style={{ background: `linear-gradient(to right, ${model.color}, transparent)` }}
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: index * 0.15 + 0.4 }}
                      />
                    </div>
                  </div>

                  {/* Border Glow */}
                  <div
                    className="absolute inset-0 rounded-2xl border-2 transition-all duration-500 pointer-events-none"
                    style={{ borderColor: `${model.color}30` }}
                  />
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{ boxShadow: `0 0 40px ${model.color}40` }}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EditionPopup
        isOpen={showPopup}
        onClose={() => setShowPopup(false)}
        edition={goldPopupData}
      />
    </>
  );
}
