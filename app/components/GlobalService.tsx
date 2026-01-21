'use client';

import { motion } from 'framer-motion';



const services = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Dünya Çapında Teslimat',
    description: "50'den fazla ülkeye özel güvenlik protokolleriyle kapıdan kapıya teslimat. Her adım tam sigorta kapsamındadır.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Premium Destek',
    description: "Çok dilli uzman ekibimiz, 7/24 erişilebilir müşteri hizmeti ile her aşamada yanınızdadır.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Hızlı İşlem',
    description: "Siparişten sevkiyata kadar tüm süreçler gerçek zamanlı takip edilir ve 48 saat içinde işleme alınır.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Esnek Ödeme',
    description: "Finansman, kiralama ve bireysel premium ödeme seçenekleri ile tamamen size özel bir satın alma deneyimi.",
  },
];

export default function GlobalService() {
  return (
    <section id="service" className="section-padding bg-white relative overflow-hidden">
      {/* Background & Decorative Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-summer-cream via-white to-summer-cream" />
        {/* Edge fades */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-summer-cream to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-summer-cream to-transparent" />
        {/* Floating elements */}
        <div className="absolute top-28 right-[12%] w-4 h-4 bg-summer-yellow/20 rounded-full" />
        <div className="absolute top-44 right-[6%] w-2 h-2 bg-ocean-blue/25 rounded-full" />
        <div className="absolute bottom-36 left-[8%] w-3 h-3 border border-summer-orange/15 rounded-full" />
        <div className="absolute bottom-20 left-[15%] w-2 h-2 bg-summer-coral/20 rounded-full" />
        {/* Decorative diamond */}
        <div className="absolute top-1/3 -left-4 w-8 h-8 border border-ocean-blue/10 rotate-45" />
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
            Servis ve Hizmet Ağı
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold mb-6 text-gray-800">
            Global Lüks, <span className="summer-text">Kişisel Hizmet</span>
          </h2>
        </motion.div>

        {/* Fotoğraf ve metin yan yana */}
        <div className="relative mb-16 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 sm:gap-10 md:gap-12 lg:gap-16">
          {/* Sadece büyük harita görseli, efektli border ile */}
          <div className="flex-[2] w-full max-w-none min-w-[220px] sm:min-w-[300px] md:min-w-[340px] lg:min-w-[400px] aspect-[2.1/1] overflow-visible flex items-center justify-center relative">
            <div className="absolute inset-0 z-10 pointer-events-none rounded-3xl" style={{
              padding: '0.25rem',
              background: 'linear-gradient(90deg, #FF6B35 0%, #FFD93D 100%)',
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude'
            }}></div>
            <img
              src="/images/harita.webp"
              alt="Dünya Haritası"
              className="rounded-3xl shadow-2xl border-4 relative z-20 object-contain"
              style={{
                width: '100%',
                height: 'auto',
                maxWidth: '900px',
                maxHeight: '450px',
                borderColor: 'transparent',
                boxShadow: '0 0 0 12px rgba(196,154,108,0.13), 0 12px 48px 0 rgba(44,38,24,0.13)',
                padding: 0,
                margin: 0
              }}
            />
          </div>
          {/* Metin alanı */}
          <div className="flex-1 w-full md:w-auto text-left md:pl-0 md:pr-2 max-w-2xl" style={{ minWidth: '180px' }}>
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 font-exo">
              Dünya çapında teslimat & premium destek
            </h3>
            <p className="text-gray-600 text-base md:text-lg mb-2 font-poppins">
              JetCar, dünyanın neresinde olursanız olun size ulaşır.<br />
              Küresel lojistik ağımız, tam sigorta güvencesi ve 7/24 premium destek ekibimizle, aracınızın güvenli, hızlı ve sorunsuz bir şekilde teslim edilmesini sağlıyoruz.
            </p>
            <p className="text-gray-600 text-base md:text-lg mt-4 font-poppins">
              Lüks bir deneyim yalnızca JetCar’da başlar, teslimattan sonra da devam eder.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl text-center group shadow-lg border border-ocean-blue/10"
            >
              <motion.div
                className="w-16 h-16 mx-auto mb-4 rounded-full bg-summer-orange/10 flex items-center justify-center text-summer-orange group-hover:bg-summer-orange/20 transition-colors"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                {service.icon}
              </motion.div>
              <h3 className="text-lg font-montserrat font-bold mb-2 text-gray-800">{service.title}</h3>
              <p className="text-gray-600 text-sm">{service.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { value: '50+', label: 'Ülke' },
            { value: '1000+', label: 'Mutlu Müşteri' },
            { value: '24/7', label: 'Destek' },
            { value: '48s', label: 'İşlem Süresi' },
          ].map((stat, index) => (
            <div key={stat.label} className="text-center">
              <motion.span
                className="block text-3xl md:text-4xl font-montserrat font-bold gold-text"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              >
                {stat.value}
              </motion.span>
              <span className="text-gray-400 text-sm tracking-widest">{stat.label.charAt(0).toUpperCase() + stat.label.slice(1).toLowerCase()}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
