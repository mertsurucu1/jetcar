'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface EditionCardProps {
  edition: {
    name: string;
    subtitle?: string;
    image: string;
    description: string;
    color: string;
  };
  index: number;
  onSelect: () => void;
}

export default function EditionCard({ edition, index, onSelect }: EditionCardProps) {
  // Check if this is the black series (dark color)
  const isBlackSeries = edition.color === '#1a1a1a' || edition.color === '#000000' || edition.name.toLowerCase().includes('siyah');
  const displayColor = isBlackSeries ? '#ffffff' : edition.color;
  
  // Get border color based on series
  const getBorderColor = () => {
    if (isBlackSeries) return 'rgba(0, 0, 0, 0.8)';
    return edition.color;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group relative overflow-hidden rounded-2xl bg-gray-900"
      style={{ 
        boxShadow: `0 0 0 2px ${getBorderColor()}`,
      }}
    >
      {/* Decorative top line gradient - like footer */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-summer-orange/40 to-transparent" />
      
      {/* Decorative glows */}
      <div className="absolute top-10 right-5 w-20 h-20 bg-summer-orange/5 rounded-full blur-[60px]" />
      <div className="absolute bottom-10 left-5 w-24 h-24 bg-ocean-blue/5 rounded-full blur-[80px]" />

      {/* Glow Effect on Hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at center, ${displayColor}15 0%, transparent 70%)`,
        }}
      />

      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={edition.image}
          alt={edition.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
        
        {/* Color Accent Line with platinum/white borders */}
        <div className="absolute bottom-0 left-0 right-0">
          <div className="h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />
          <motion.div
            className="h-1"
            style={{ backgroundColor: edition.color }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.2 + 0.4 }}
          />
          <div className="h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div
          className="w-3 h-3 rounded-full mb-4 border-2 border-white/70"
          style={{ backgroundColor: edition.color }}
        />
        
        <h3 className="text-xl font-montserrat font-bold mb-1 text-white group-hover:text-summer-orange transition-colors">
          {edition.name}
        </h3>
        
        {edition.subtitle && (
          <p className="text-sm font-medium mb-2" style={{ color: edition.color === '#1a1a1a' ? '#888' : edition.color }}>
            {edition.subtitle}
          </p>
        )}
        
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {edition.description}
        </p>

        {/* Button with background box */}
        <motion.button
          onClick={onSelect}
          className={`relative flex items-center space-x-2 text-sm font-medium transition-all px-4 py-2 rounded-lg border ${isBlackSeries ? 'border-white/60' : 'border-white/20'}`}
          style={{ color: isBlackSeries ? '#1a1a1a' : displayColor }}
          whileHover={{ x: 5 }}
        >
          {/* Button background */}
          <div 
            className={`absolute inset-0 rounded-lg ${isBlackSeries ? 'bg-white opacity-90' : 'opacity-15'}`}
            style={{ backgroundColor: isBlackSeries ? undefined : displayColor }}
          />
          <span className="relative z-10">Detayları Gör</span>
          <svg className="w-4 h-4 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </motion.button>
      </div>

      {/* Border Glow on Hover */}
      <div
        className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-opacity-30 transition-all duration-500 pointer-events-none"
        style={{ borderColor: `${displayColor}` }}
      />
    </motion.div>
  );
}
