'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import EditionCard from './EditionCard';
import EditionPopup from './EditionPopup';

const editions = [
  {
    name: 'Yeşil Serisi',
    subtitle: 'Doğanın Gücünden İlham',
    image: '/images/yeşil-turuncu-siyah serisi/yeşil.webp',
    description: 'Doğanın enerjisini modern güçle buluşturan Yeşil Serisi, çevreye saygılı lüksün en iddialı yorumudur.',
    color: '#00A651',
    gallery: [
      '/images/yeşil-turuncu-siyah serisi/yeşil araç/yeşil araç detay1 .webp',
      '/images/yeşil-turuncu-siyah serisi/yeşil araç/yeşil araç detay2.webp',
      '/images/yeşil-turuncu-siyah serisi/yeşil araç/yeşil araç detay3.webp',
      '/images/yeşil-turuncu-siyah serisi/yeşil araç/yeşil araç detay4.webp',
      '/images/yeşil-turuncu-siyah serisi/yeşil araç/yeşil araç detay5.webp',
    ],
    features: [
      'İnci efektli zümrüt metalik kaplama',
      'Çevre dostu iç mekan malzemeleri',
      'Geliştirilmiş rejeneratif frenleme',
      'Karbon-nötr üretim',
      'Özel yeşil ambiyans aydınlatma',
    ],
  },
  {
    name: 'Turuncu Serisi',
    subtitle: 'Tutku & Adrenalin',
    image: '/images/yeşil-turuncu-siyah serisi/turuncu.webp',
    description: 'Agresif hatları ve sportif karakteriyle Turuncu Serisi, sahneye çıkar çıkmaz tüm ilgiyi üzerine çeker.',
    color: '#FF6B35',
    gallery: [
      '/images/yeşil-turuncu-siyah serisi/turuncu araç/turuncu araç detay1.webp',
      '/images/yeşil-turuncu-siyah serisi/turuncu araç/turuncu araç detay2.webp',
      '/images/yeşil-turuncu-siyah serisi/turuncu araç/turuncu araç detay3.webp',
      '/images/yeşil-turuncu-siyah serisi/turuncu araç/turuncu araç detay4.webp',
      '/images/yeşil-turuncu-siyah serisi/turuncu araç/turuncu araç detay5.webp',
    ],
    features: [
      'Parlak turuncu tri-coat kaplama',
      'Spor tasarım detayları',
      'Yüksek performans egzoz sistemi',
      'Yarış pisti hazır süspansiyon',
      'Özel spor iç mekan paketi',
    ],
  },
  {
    name: 'Siyah Serisi',
    subtitle: 'Karizma & Saf Güç',
    image: '/images/yeşil-turuncu-siyah serisi/siyah.webp',
    description: 'Sofistike detayları ve güçlü duruşuyla Siyah Serisi, JetCar koleksiyonunun en prestijli yorumlarından biridir.',
    color: '#1a1a1a',
    gallery: [
      '/images/yeşil-turuncu-siyah serisi/siyah araç/siyah araç detay1.webp',
      '/images/yeşil-turuncu-siyah serisi/siyah araç/siyah araç detay2.webp',
      '/images/yeşil-turuncu-siyah serisi/siyah araç/siyah araç detay3.webp',
      '/images/yeşil-turuncu-siyah serisi/siyah araç/siyah araç detay4.webp',
      '/images/yeşil-turuncu-siyah serisi/siyah araç/siyah araç detay5.webp',
    ],
    features: [
      'Derin siyah metalik kaplama',
      'Karbon fiber detaylar',
      'Premium deri iç mekan',
      'Gizli ambiyans aydınlatma',
      'Numaralı limitli edisyon rozeti',
    ],
  },
];

export default function FeaturedModel() {
  const [selectedEdition, setSelectedEdition] = useState<typeof editions[0] | null>(null);

  return (
    <section id="featured" className="section-padding bg-summer-cream relative overflow-hidden">
      {/* Background & Decorative Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-summer-cream via-white/50 to-summer-cream" />

        {/* Flowing curved lines */}
        <svg className="absolute top-1/4 left-0 w-full h-64 opacity-20" viewBox="0 0 1440 200" preserveAspectRatio="none">
          <path d="M0,100 Q360,20 720,100 T1440,100" fill="none" stroke="#FF6B35" strokeWidth="2" />
          <path d="M0,120 Q360,40 720,120 T1440,120" fill="none" stroke="#00B4D8" strokeWidth="1.5" strokeDasharray="10,10" />
          <path d="M0,80 Q360,160 720,80 T1440,80" fill="none" stroke="#FFD93D" strokeWidth="1" />
        </svg>

        {/* Floating animated circles */}
        <motion.div
          animate={{ y: [0, -15, 0], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-[15%] w-6 h-6 bg-gradient-to-br from-summer-orange/30 to-summer-coral/20 rounded-full blur-sm"
        />
        <motion.div
          animate={{ y: [0, 12, 0], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-40 right-[25%] w-4 h-4 bg-gradient-to-br from-ocean-blue/40 to-sky-blue/30 rounded-full blur-sm"
        />
        <motion.div
          animate={{ y: [0, -20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-32 left-[10%] w-8 h-8 bg-gradient-to-br from-summer-yellow/25 to-summer-peach/20 rounded-full blur-sm"
        />
        <motion.div
          animate={{ y: [0, 10, 0], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute bottom-20 left-[20%] w-5 h-5 bg-gradient-to-br from-summer-coral/30 to-summer-orange/25 rounded-full blur-sm"
        />

        {/* Large soft glows */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-summer-orange/10 to-summer-coral/5 rounded-full blur-[150px]" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-ocean-blue/10 to-sky-blue/5 rounded-full blur-[150px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-summer-yellow/5 via-transparent to-transparent rounded-full blur-[100px]" />

        {/* Decorative geometric shapes */}
        <div className="absolute top-1/2 -right-10 w-40 h-40 border border-summer-orange/15 rounded-full" />
        <div className="absolute top-1/2 -right-5 w-28 h-28 border border-summer-coral/10 rounded-full" />
        <div className="absolute top-1/3 left-[5%] w-20 h-20 border border-ocean-blue/10 rotate-45" />

        {/* Horizontal flowing lines */}
        <div className="absolute top-[20%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-summer-orange/20 to-transparent" />
        <div className="absolute top-[80%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-ocean-blue/15 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-summer-orange text-sm tracking-widest mb-4 inline-block font-semibold"
          >
            Benzersiz Tasarım – Üstün Performans
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold mb-6 text-gray-800">
            Lüks ve Gücün <span className="summer-text">Yeni Tanımı</span>
          </h2>
        </motion.div>

        {/* Hero Section - Featured Model Image + Intro Text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid lg:grid-cols-2 gap-8 items-center mb-16"
        >
          {/* Left - Featured Image */}
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl group">
            <Image
              src="/images/lüksVeGucun.webp"
              alt="Lüks ve Gücün Tanımı"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-white text-sm font-semibold tracking-wider">2025 KOLEKSİYONU</span>
            </div>
          </div>

          {/* Right - Intro Text */}
          <div className="lg:pl-8">
            <h3 className="text-3xl md:text-4xl font-montserrat font-bold mb-6 text-gray-800">
              Spor Otomobil Estetiği <span className="text-summer-orange">Denizin Üzerinde</span>
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              JetCar, spor otomobil estetiğini denizin üzerine taşıyan özel üretim bir performans aracıdır.
              Her model, ileri mühendislik ve el işçiliğini birleştirerek benzersiz bir hız, denge ve prestij sunar.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Krom Kaplama Tasarım Serileri JetCar modelleri, sahibine sadece bir araç değil; ayrıcalık, güç ve
              unutulmaz bir sahne kazandırır.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-ocean-blue"></div>
                <span className="text-gray-700 font-medium">Ultra Performans</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-summer-orange"></div>
                <span className="text-gray-700 font-medium">Özel Üretim</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <span className="text-gray-700 font-medium">Sınırlı Seri</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Edition Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {editions.map((edition, index) => (
            <EditionCard
              key={edition.name}
              edition={edition}
              index={index}
              onSelect={() => setSelectedEdition(edition)}
            />
          ))}
        </div>


      </div>

      {/* Edition Popup */}
      <EditionPopup
        isOpen={!!selectedEdition}
        onClose={() => setSelectedEdition(null)}
        edition={selectedEdition}
      />
    </section>
  );
}
