'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const grandTouring = {
  name: 'Grand Touring Serisi',
  description: 'Grand Touring Serisi, uzun mesafe sürüşlerini bir ritüele dönüştüren premium konfor ve genişletilmiş menzil teknolojisiyle tasarlanmıştır. Her yolculuk, zarafet ve ayrıcalığın birleştiği benzersiz bir deneyime dönüşür.',
  image: '/images/grand touring concept/büyükResim.webp',
  features: ['Genişletilmiş Menzil', 'Premium Konfor', 'Tur Paketi'],
  gallery: [
    '/images/grand touring concept/black/GT_black_12.webp',
    '/images/grand touring concept/black/GT_black_13.webp',
    '/images/grand touring concept/black/GT_black_14.webp',
    '/images/grand touring concept/black/GT_black_15.webp',
    '/images/grand touring concept/blue/GT_blue_1.webp',
    '/images/grand touring concept/blue/GT_blue_2.webp',
    '/images/grand touring concept/blue/GT_blue_3.webp',
    '/images/grand touring concept/white/GT_white_10.webp',
    '/images/grand touring concept/white/GT_white_13.webp',
    '/images/grand touring concept/white/GT_white_14.webp',
  ],
  specs: [
    { label: 'Menzil', value: '850 km' },
    { label: 'Hız', value: '280 km/s' },
    { label: 'Güç', value: '620 HP' },
    { label: 'Batarya', value: '120 kWh' },
  ],
};

// Grand Touring Popup Component
function GrandTouringPopup({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [activeImage, setActiveImage] = useState(0);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[999]"
          />

          {/* Close Button - Outside panel */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.2 }}
            onClick={onClose}
            className="fixed top-6 left-[calc(min(100%,42rem)+1rem)] z-[1000] p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all hover:scale-110"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </motion.button>

          <motion.div
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 z-[999] w-full max-w-2xl bg-gray-900 shadow-2xl overflow-y-auto"
          >

            <div className="p-8">
              <div className="relative aspect-video rounded-xl overflow-hidden mb-4">
                <Image
                  src={grandTouring.gallery[activeImage]}
                  alt={grandTouring.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 px-3 py-1 bg-summer-coral/90 backdrop-blur-sm rounded-full text-xs font-medium text-white font-poppins">
                  Grand Touring
                </div>
              </div>

              <div className="flex gap-2 mb-6">
                {grandTouring.gallery.map((img, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setActiveImage(index)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${activeImage === index ? 'border-summer-coral' : 'border-transparent hover:border-gray-600'
                      }`}
                  >
                    <Image src={img} alt={`View ${index + 1}`} fill className="object-cover" />
                  </motion.button>
                ))}
              </div>

              <span className="text-summer-coral text-sm tracking-widest mb-2 inline-block font-poppins">
                Uzun Mesafeli Lüksün Yeni İfadesi
              </span>
              <h2 className="text-3xl font-exo font-bold mb-4 text-white">{grandTouring.name}</h2>
              <p className="text-gray-400 mb-6 leading-relaxed font-poppins">{grandTouring.description}</p>



              <h3 className="text-sm tracking-widest text-gray-500 mb-4 font-poppins">Özellikler</h3>
              <div className="flex flex-wrap gap-2 mb-8">
                {grandTouring.features.map((feature) => (
                  <span key={feature} className="px-3 py-1 bg-summer-coral/10 border border-summer-coral/30 rounded-full text-xs text-summer-coral font-medium font-poppins">
                    {feature}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <button
                  className="flex-1 py-3 rounded-lg font-semibold bg-summer-coral text-white hover:bg-summer-coral/90 transition-all font-poppins"
                  onClick={() => {
                    const contact = document.getElementById('contact');
                    if (contact) {
                      contact.scrollIntoView({ behavior: 'smooth' });
                    }
                    onClose();
                  }}
                >
                  Yapılandır veya Test Sürüşü için İletişime Geç
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function ComingSoon() {
  const [isGrandTouringOpen, setIsGrandTouringOpen] = useState(false);

  return (
    <section id="coming-soon" className="section-padding bg-summer-cream relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-summer-cream via-white/40 to-summer-cream" />
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-summer-coral/5 rounded-full blur-[180px]" />
        <div className="absolute bottom-1/3 left-0 w-[400px] h-[400px] bg-summer-peach/5 rounded-full blur-[180px]" />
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
            className="text-summer-orange text-sm tracking-widest mb-4 inline-block font-semibold font-poppins"
          >
            Yeni Nesil JetCar Koleksiyonları
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-exo font-bold mb-6 text-gray-800">
            Gelecek <span className="summer-text">Seriler</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg font-poppins">
            Yakında tanıtılacak olan yeni nesil seriler, JetCar&apos;ın estetik anlayışını ileri mühendislikle birleştirerek sürüş deneyimini yeni bir seviyeye taşıyor.
          </p>
        </motion.div>

        {/* Grand Touring Series */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="relative aspect-video rounded-2xl overflow-hidden group shadow-xl">
              <Image
                src={grandTouring.image}
                alt={grandTouring.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />
              <div className="absolute inset-0 border-2 border-white/20 rounded-2xl group-hover:border-summer-orange/50 transition-colors duration-500" />

              {/* Coming Soon Badge */}
              <div className="absolute top-4 right-4 px-4 py-2 bg-summer-orange/90 backdrop-blur-sm rounded-full">
                <span className="text-white text-sm font-semibold font-poppins">Yakında</span>
              </div>
            </div>
            <div className="lg:pl-8">
              <span className="text-summer-coral text-sm tracking-widest mb-2 inline-block font-semibold font-poppins">Uzun Mesafeli Lüksün Yeni İfadesi</span>
              <h3 className="text-3xl md:text-4xl font-exo font-bold mb-4 text-gray-800">{grandTouring.name}</h3>
              <p className="text-gray-600 mb-6 text-lg font-poppins">{grandTouring.description}</p>
              <div className="flex flex-wrap gap-3 mb-6">
                {grandTouring.features.map((feature) => (
                  <span key={feature} className="px-4 py-2 bg-white/80 rounded-full text-sm text-gray-700 border border-ocean-blue/20 shadow-sm font-poppins">
                    {feature}
                  </span>
                ))}
              </div>
              <motion.button
                onClick={() => setIsGrandTouringOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-summer font-poppins"
              >
                Grand Touring&apos;i Keşfet
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Grand Touring Popup */}
      <GrandTouringPopup
        isOpen={isGrandTouringOpen}
        onClose={() => setIsGrandTouringOpen(false)}
      />
    </section>
  );
}
