'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const collections = [
  {
    name: 'Royal Violet Chrome',
    description: 'Sahne ışığını sevenler için dramatik ve iddialı bir duruş.',
    longDescription: 'Royal Violet Chrome, cesur ve sofistike bir ifade arayanlar için tasarlandı. Mor tonlarının derinliği ve krom kaplamanın parlaklığı, her bakış açısından farklı bir görünüm sunar. Sahne ışıklarında büyüleyici yansımalar yaratan bu özel renk, dikkat çekici olmak isteyenler için ideal.',
    image: '/images/özel koleksiyonlar/royal violet chrome.webp',
    color: '#8B5CF6',
    features: ['Krom Kaplama', 'Özel Üretim', 'Sahne Işığı Efekti', 'Premium Finish'],
    specs: [
      { label: 'Kaplama', value: 'Chrome' },
      { label: 'Ton', value: 'Violet' },
      { label: 'Parlaklık', value: 'Ultra' },
      { label: 'Üretim', value: 'Sınırlı' },
    ],
  },
  {
    name: 'Rose Chrome',
    description: 'Enerjik, genç ve cesur bir karakter için tasarlandı.',
    longDescription: 'Rose Chrome, modern ve cesur bir estetik arayanlar için mükemmel bir seçim. Pembe tonlarının enerjisi ile krom kaplamanın lüks görünümü bir araya gelerek benzersiz bir karakter oluşturur. Genç ruhlu, trend belirleyici kişilikler için ideal.',
    image: '/images/özel koleksiyonlar/rose chrome.webp',
    color: '#EC4899',
    features: ['Krom Kaplama', 'Trend Tasarım', 'Enerji Dolu', 'Cesur Görünüm'],
    specs: [
      { label: 'Kaplama', value: 'Chrome' },
      { label: 'Ton', value: 'Rose' },
      { label: 'Stil', value: 'Bold' },
      { label: 'Üretim', value: 'Sınırlı' },
    ],
  },
  {
    name: 'Crystal Blue Chrome',
    description: 'Su üzerinde ışığı cam gibi kıran, ferah ve prestijli bir görünüm.',
    longDescription: 'Crystal Blue Chrome, denizin berraklığını ve gökyüzünün derinliğini yansıtır. Kristal mavi tonları, su üzerinde seyir halindeyken ışıkla dans eder. Ferahlık, prestij ve huzuru bir arada sunan bu renk, zarif bir duruş arayanlar için.',
    image: '/images/özel koleksiyonlar/crystal blue chrome.webp',
    color: '#06B6D4',
    features: ['Krom Kaplama', 'Kristal Efekt', 'Su Uyumlu', 'Prestijli Görünüm'],
    specs: [
      { label: 'Kaplama', value: 'Chrome' },
      { label: 'Ton', value: 'Crystal' },
      { label: 'Efekt', value: 'Glass' },
      { label: 'Üretim', value: 'Sınırlı' },
    ],
  },
];

// Collection Popup Component
function CollectionPopup({ isOpen, onClose, collection }: { isOpen: boolean; onClose: () => void; collection: typeof collections[0] | null }) {
  if (!isOpen || !collection) return null;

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

          {/* Close Button - Outside popup */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.2 }}
            onClick={onClose}
            className="fixed top-6 right-6 z-[1000] p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all hover:scale-110"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </motion.button>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[999] flex items-center justify-center p-4"
          >
            <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden relative">

              <div className="relative aspect-video">
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-6">
                <h2 className="text-2xl font-exo font-bold mb-2" style={{ color: collection.color }}>{collection.name}</h2>
                <p className="text-gray-600 mb-4 font-poppins">{collection.longDescription}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {collection.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 rounded-full text-xs font-medium font-poppins"
                      style={{
                        backgroundColor: `${collection.color}15`,
                        color: collection.color,
                      }}
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <button
                  className="w-full py-3 rounded-xl font-semibold text-white transition-all hover:opacity-90 font-poppins"
                  style={{ backgroundColor: collection.color }}
                  onClick={() => {
                    const contactSection = document.querySelector('#contact');
                    if (contactSection) {
                      contactSection.scrollIntoView({ behavior: 'smooth' });
                    }
                    onClose();
                  }}
                >
                  İletişime Geç
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function SpecialCollections() {
  const [selectedCollection, setSelectedCollection] = useState<typeof collections[0] | null>(null);

  return (
    <section id="special-collections" className="section-padding bg-summer-cream relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-summer-cream via-white/40 to-summer-cream" />
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-summer-peach/5 rounded-full blur-[180px]" />
        <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-sky-blue/5 rounded-full blur-[180px]" />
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
            Krom Kaplama Tasarım Serileri
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-exo font-bold mb-6 text-gray-800">
            Özel <span className="summer-text">Koleksiyonlar</span>
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg font-poppins">
            JetCar&apos;ın krom kaplama özel koleksiyonları, sahne ışığını üzerine çeken tasarımlardır.
            Her renk, ayna efektli parlak yüzeyi ve koleksiyon değeri taşıyan estetiğiyle sürüşü gerçek bir şova dönüştürür.
          </p>
        </motion.div>

        {/* Collections Grid - 3 Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              onClick={() => setSelectedCollection(collection)}
              className="group cursor-pointer"
            >
              {/* Card */}
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">
                {/* Collection Name Header */}
                <div className="text-center py-4 border-b border-gray-100">
                  <h4 className="text-lg font-exo font-bold" style={{ color: collection.color }}>
                    {collection.name}
                  </h4>
                </div>

                {/* Image */}
                <div className="relative aspect-[4/3] bg-gradient-to-b from-gray-100 to-gray-200 overflow-hidden">
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Description */}
                <div className="p-5 text-center flex items-center justify-center h-[4em] min-h-[4em]">
                  <p className="text-gray-600 text-sm font-poppins leading-relaxed w-full line-clamp-2" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', paddingTop: '1em', paddingBottom: '1em' }}>
                    {collection.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-block border-t border-gray-300 pt-8 max-w-2xl">
            <p className="text-gray-700 font-poppins leading-relaxed">
              <span className="font-semibold text-gray-800">JetCar&apos;ın krom kaplama özel koleksiyonları</span>, sahne ışığını üzerine çeken tasarımlardır.
              Her renk, ayna efektli parlak yüzeyi ve koleksiyon değeri taşıyan estetiğiyle sürüşü gerçek bir şova dönüştürür.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Collection Popup */}
      <CollectionPopup
        isOpen={!!selectedCollection}
        onClose={() => setSelectedCollection(null)}
        collection={selectedCollection}
      />
    </section>
  );
}
