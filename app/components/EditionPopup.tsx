'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

interface EditionPopupProps {
  isOpen: boolean;
  onClose: () => void;
  edition: {
    name: string;
    subtitle?: string;
    image: string;
    description: string;
    features: string[];
    color: string;
    gallery?: string[];
  } | null;
}

export default function EditionPopup({ isOpen, onClose, edition }: EditionPopupProps) {
  const [activeImage, setActiveImage] = useState(0);

  if (!edition) return null;

  const galleryImages = edition.gallery || [edition.image];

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

          {/* Close Button - Outside the panel */}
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
              {/* Main Image */}
              <div className="relative aspect-video rounded-xl overflow-hidden mb-4">
                <Image
                  src={galleryImages[activeImage]}
                  alt={edition.name}
                  fill
                  className="object-cover"
                />
                <div
                  className="absolute top-4 left-4 px-3 py-1 backdrop-blur-sm rounded-full text-xs font-medium text-white font-poppins"
                  style={{ backgroundColor: `${edition.color}E6` }}
                >
                  {edition.subtitle || edition.name}
                </div>
              </div>

              {/* Thumbnail Gallery */}
              {galleryImages.length > 1 && (
                <div className="flex gap-2 mb-6">
                  {galleryImages.map((img, index) => (
                    <motion.button
                      key={index}
                      onClick={() => setActiveImage(index)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`relative w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${activeImage === index ? 'border-summer-orange' : 'border-transparent hover:border-gray-600'
                        }`}
                    >
                      <Image src={img} alt={`View ${index + 1}`} fill className="object-cover" />
                    </motion.button>
                  ))}
                </div>
              )}

              {/* Content - No features/keywords */}
              <span
                className="text-sm tracking-widest mb-2 inline-block font-poppins"
                style={{ color: edition.color === '#1a1a1a' ? '#888' : edition.color }}
              >
                Özel Tasarım Serisi
              </span>
              <h2 className="text-3xl font-exo font-bold mb-4 text-white">{edition.name}</h2>
              <p className="text-gray-400 mb-8 leading-relaxed font-poppins">{edition.description}</p>

              {/* CTA Button */}
              <button
                className={`w-full py-3 rounded-lg font-semibold transition-all font-poppins ${edition.name.includes('Siyah')
                    ? 'text-gray-800 bg-white hover:bg-gray-100'
                    : 'text-white hover:opacity-90'
                  }`}
                style={
                  edition.name.includes('Siyah')
                    ? { background: 'linear-gradient(120deg, #fff 60%, #e5e5e5 100%)' }
                    : { backgroundColor: edition.color }
                }
                onClick={() => {
                  const contactSection = document.querySelector('#contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  }
                  onClose();
                }}
              >
                Yapılandır veya Test Sürüşü için İletişime Geç
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}