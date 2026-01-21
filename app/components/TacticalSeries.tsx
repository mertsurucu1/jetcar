'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const tacticalSeries = {
  name: 'Taktik Serisi',
  description: 'Taktik Serisi, güçlendirilmiş gövde yapısı, gelişmiş stabilite teknolojisi ve taktik navigasyon ekranlarıyla zorlu deniz koşullarında maksimum performans sunar. Profesyonel kullanım, keşif görevleri ve macera odaklı sürüşler için tasarlanmıştır.',
  features: ['Güçlendirilmiş Gövde', 'Stabilite Teknolojisi', 'Maksimum Performans'],
};

const tactical = [
  {
    name: 'Taktik Marine S1',
    description: 'Zorlu deniz koşullarında üstün dayanıklılık ve performans. Güçlendirilmiş gövde yapısı ve taktik navigasyon ekranlarıyla profesyonel kullanım için tasarlandı.',
    image: '/images/tactical marine series/tactical marine s1.webp',
    features: ['Güçlendirilmiş Gövde', 'Taktik Ekran', 'Stabilite Sistemi', 'Profesyonel Kullanım', 'Keşif Modu'],
    gallery: [
      '/images/tactical marine series/tactical marine s1/tactical marine s1_1.webp',
      '/images/tactical marine series/tactical marine s1/tactical marine s1_2.webp',
      '/images/tactical marine series/tactical marine s1/tactical marine s1_3.webp',
      '/images/tactical marine series/tactical marine s1/tactical marine s1_4.webp',
      '/images/tactical marine series/tactical marine s1/tactical marine s1_5.webp',
      '/images/tactical marine series/tactical marine s1/tactical marine s1_6.webp',
      '/images/tactical marine series/tactical marine s1/tactical marine s1_7.webp',
      '/images/tactical marine series/tactical marine s1/tactical marine s1_8.webp',
    ],
  },
  {
    name: 'Taktik Marine S2',
    description: 'Gelişmiş stabilite teknolojisi ve maksimum performans. En zorlu deniz koşullarında bile güvenli ve konforlu sürüş deneyimi sunar.',
    image: '/images/tactical marine series/tactical marine s2.webp',
    features: ['Gelişmiş Stabilite', 'Maksimum Performans', 'Güvenli Sürüş', 'Konfor Sistemi', 'Uzun Menzil'],
    gallery: [
      '/images/tactical marine series/tactical marine s2/tactical marine s2_1.webp',
      '/images/tactical marine series/tactical marine s2/tactical marine s2_2.webp',
      '/images/tactical marine series/tactical marine s2/tactical marine s2_3.webp',
      '/images/tactical marine series/tactical marine s2/tactical marine s2_4.webp',
      '/images/tactical marine series/tactical marine s2/tactical marine s2_5.webp',
      '/images/tactical marine series/tactical marine s2/tactical marine s2_6.webp',
      '/images/tactical marine series/tactical marine s2/tactical marine s2_7.webp',
      '/images/tactical marine series/tactical marine s2/tactical marine s2_8.webp',
    ],
  },
];

// Tactical Popup Component with Tab Menu
function TacticalPopup({ isOpen, onClose, initialModel }: { isOpen: boolean; onClose: () => void; initialModel: typeof tactical[0] | null }) {
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState<'S1' | 'S2'>(initialModel?.name.includes('S1') ? 'S1' : 'S2');

  const model = activeTab === 'S1' ? tactical[0] : tactical[1];

  const handleTabChange = (tab: 'S1' | 'S2') => {
    setActiveTab(tab);
    setActiveImage(0);
  };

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
              {/* Tab Menu */}
              <div className="flex gap-2 mb-6">
                <button
                  onClick={() => handleTabChange('S1')}
                  className={`flex-1 py-3 px-6 rounded-lg font-semibold text-sm transition-all font-poppins ${activeTab === 'S1'
                    ? 'bg-ocean-blue text-white'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                    }`}
                >
                  Taktik S1
                </button>
                <button
                  onClick={() => handleTabChange('S2')}
                  className={`flex-1 py-3 px-6 rounded-lg font-semibold text-sm transition-all font-poppins ${activeTab === 'S2'
                    ? 'bg-ocean-blue text-white'
                    : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                    }`}
                >
                  Taktik S2
                </button>
              </div>

              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative aspect-video rounded-xl overflow-hidden mb-4">
                  <Image
                    src={model.gallery[activeImage]}
                    alt={model.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-ocean-blue/90 backdrop-blur-sm rounded-full text-xs font-medium text-white font-poppins">
                    {activeTab}
                  </div>
                </div>

                <div className="flex gap-2 mb-6">
                  {model.gallery.map((img, index) => (
                    <motion.button
                      key={index}
                      onClick={() => setActiveImage(index)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`relative w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${activeImage === index
                        ? 'border-ocean-blue'
                        : 'border-transparent hover:border-gray-600'
                        }`}
                    >
                      <Image src={img} alt={`${model.name} view ${index + 1}`} fill className="object-cover" />
                    </motion.button>
                  ))}
                </div>

                <span className="text-ocean-blue text-sm tracking-widest mb-2 inline-block font-poppins">
                  Taktik Serisi
                </span>
                <h2 className="text-3xl font-exo font-bold mb-4 text-white">{model.name}</h2>
                <p className="text-gray-400 mb-6 leading-relaxed font-poppins">{tacticalSeries.description}</p>

                <h3 className="text-sm tracking-widest text-gray-500 mb-4 font-poppins">Özellikler</h3>
                <div className="flex flex-wrap gap-2 mb-8">
                  {model.features.map((feature) => (
                    <span key={feature} className="px-3 py-1 bg-ocean-blue/10 border border-ocean-blue/30 rounded-full text-xs text-ocean-blue font-medium font-poppins">
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <button
                    className="flex-1 py-3 rounded-lg font-semibold bg-ocean-blue text-white hover:bg-ocean-blue/90 transition-all font-poppins"
                    onClick={() => {
                      const contact = document.getElementById('contact');
                      if (contact) {
                        contact.scrollIntoView({ behavior: 'smooth' });
                      }
                      onClose();
                    }}
                  >
                    Test Sürüşü veya Yapılandırma için İletişime Geçin
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function TacticalSeries() {
  const [selectedTactical, setSelectedTactical] = useState<typeof tactical[0] | null>(null);

  return (
    <section id="tactical-series" className="py-12 px-4 md:px-8 lg:px-16 bg-summer-cream relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-summer-cream via-white/40 to-summer-cream" />
        <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-ocean-blue/5 rounded-full blur-[180px]" />
        <div className="absolute bottom-1/3 right-0 w-[400px] h-[400px] bg-summer-peach/5 rounded-full blur-[180px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-ocean-blue text-sm tracking-widest mb-4 inline-block font-semibold font-poppins"
          >
            Zorlu Koşullar İçin Üst Düzey Dayanıklılık
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-exo font-bold mb-6 text-gray-800">
            Taktik <span className="ocean-text">Serisi</span>
          </h2>
        </motion.div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Sol - Yazı */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 text-left"
          >
            <p className="text-gray-600 text-lg font-poppins leading-relaxed">
              {tacticalSeries.description}
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              {tacticalSeries.features.map((feature) => (
                <span key={feature} className="px-4 py-2 bg-white/80 rounded-full text-sm text-gray-700 border border-ocean-blue/20 shadow-sm font-poppins">
                  {feature}
                </span>
              ))}
            </div>
            <motion.button
              onClick={() => setSelectedTactical(tactical[0])}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-ocean font-poppins"
            >
              Taktik Serisi&apos;ni Keşfet
            </motion.button>
          </motion.div>

          {/* Sağ - Diagonal Two Images Layout */}
          <div className="relative h-[400px]">
            {/* S1 Image - Top Left */}
            <motion.div
              initial={{ opacity: 0, x: -30, y: -30 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ scale: 1.05, zIndex: 20 }}
              onClick={() => setSelectedTactical(tactical[0])}
              className="absolute top-0 left-0 w-[65%] aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl cursor-pointer group z-10"
            >
              <Image
                src={tactical[0].image}
                alt={tactical[0].name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute inset-0 border-2 border-white/20 rounded-2xl group-hover:border-ocean-blue/50 transition-colors duration-500" />
              <div className="absolute top-4 left-4 px-3 py-1 bg-ocean-blue/90 backdrop-blur-sm rounded-full text-xs font-medium text-white font-poppins">
                S1
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <h4 className="text-white font-bold text-lg font-exo">{tactical[0].name}</h4>
              </div>
            </motion.div>

            {/* S2 Image - Bottom Right */}
            <motion.div
              initial={{ opacity: 0, x: 30, y: 30 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              whileHover={{ scale: 1.05, zIndex: 20 }}
              onClick={() => setSelectedTactical(tactical[1])}
              className="absolute bottom-0 right-0 w-[65%] aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl cursor-pointer group z-0"
            >
              <Image
                src={tactical[1].image}
                alt={tactical[1].name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute inset-0 border-2 border-white/20 rounded-2xl group-hover:border-ocean-blue/50 transition-colors duration-500" />
              <div className="absolute top-4 left-4 px-3 py-1 bg-ocean-blue/90 backdrop-blur-sm rounded-full text-xs font-medium text-white font-poppins">
                S2
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <h4 className="text-white font-bold text-lg font-exo">{tactical[1].name}</h4>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Tactical Popup */}
      <TacticalPopup
        isOpen={!!selectedTactical}
        onClose={() => setSelectedTactical(null)}
        initialModel={selectedTactical}
      />
    </section>
  );
}
