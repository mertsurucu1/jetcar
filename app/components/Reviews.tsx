'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

// Instagram style posts - 3 posts side by side
const instagramPosts = [
  {
    image: '/images/müşteriPost/post1.webp',
    username: 'worldvoyager.gg',
    profile: '',
    likes: '1,542',
    caption: '“Hayatımda gördüğüm en sinematik an buydu. Dubai skyline + gold JetCar = tam bir rüya! Su üstünde böyle bir hız ve konfor inanılmaz bir deneyimdi. Kendimi adeta bir film sahnesinin içindeymiş gibi hissettim. Sunset ışıkları, altın yansıma, su üzerindeki hız... Tarif edilemez bir lüks.”',
  },
  {
    image: '/images/müşteriPost/post2.webp',
    username: 'goldwave.journey',
    profile: '',
    likes: '2,003',
    caption: '“Bu kadar özgür hissettiğimi hatırlamıyorum! Dalgaların üstünde kaymak, rüzgarın yüzünüze vurması ve o güç... JetCar kesinlikle yeni bağımlılığım oldu.”',
  },
  {
    image: '/images/müşteriPost/post3.webp',
    username: 'sunsetvelocity._',
    profile: '',
    likes: '1,789',
    caption: '“Okyanusun üzerinde araba sürmek nasıl bir his biliyor musunuz? Kelimenin tam anlamıyla çılgınlık! Hem güvenli hem de aşırı eğlenceli bir ride. Tekrar yapmak için sabırsızlanıyorum.”',
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="section-padding bg-summer-cream relative overflow-hidden">
      {/* Background & Decorative Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-summer-cream via-white/60 to-summer-cream" />
        {/* Center glow */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-summer-yellow/6 rounded-full blur-[200px]" />
        {/* Floating decorations */}
        <div className="absolute top-20 left-[10%] w-3 h-3 bg-summer-orange/20 rounded-full" />
        <div className="absolute top-32 left-[18%] w-2 h-2 bg-ocean-blue/25 rounded-full" />
        <div className="absolute bottom-28 right-[12%] w-4 h-4 border border-summer-yellow/20 rounded-full" />
        <div className="absolute bottom-40 right-[5%] w-2 h-2 bg-summer-coral/20 rounded-full" />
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
            Gerçek JetCar Deneyimleri
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-montserrat font-bold mb-6 text-gray-800">
            Müşterilerimiz <span className="summer-text">Ne Diyor</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Dünya genelinde yüzlerce JetCar sahibi, üstün performans ve premium hizmet kalitemizden duydukları memnuniyeti paylaşıyor.
          </p>
        </motion.div>

        {/* Instagram Posts Grid - 3 Side by Side */}
        <div className="grid md:grid-cols-3 gap-6">
          {instagramPosts.map((post, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-100 group flex flex-col min-h-[540px] h-[540px]"
            >
              {/* Instagram Header */}
              <div className="flex items-center p-4 border-b border-gray-100">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-summer-orange via-pink-500 to-purple-600 p-0.5 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.username + ' profil fotoğrafı'}
                    className="w-full h-full object-cover rounded-full border-2 border-white"
                  />
                </div>
                <div className="ml-3">
                  <p className="text-sm font-semibold text-gray-800">{post.username}</p>
                </div>
                <svg className="w-5 h-5 ml-auto text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="6" r="1.5" />
                  <circle cx="12" cy="12" r="1.5" />
                  <circle cx="12" cy="18" r="1.5" />
                </svg>
              </div>

              {/* Post Image */}
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={post.image}
                  alt={`JetCar Instagram Post ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Post Actions */}
              <div className="p-4 flex flex-col flex-1 justify-end">
                <div className="flex items-center space-x-4 mb-3">
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                    <svg className="w-7 h-7 text-gray-800 hover:text-red-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                    <svg className="w-7 h-7 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                    <svg className="w-7 h-7 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                  </motion.button>
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="ml-auto">
                    <svg className="w-7 h-7 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                  </motion.button>
                </div>
                
                <p className="text-sm font-semibold text-gray-800 mb-2">{post.likes} beğenme</p>
                <p className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-800">{post.username}</span> {post.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="https://www.instagram.com/lgmarine_official/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-shadow"
            style={{ display: 'inline-flex', transition: 'transform 0.2s' }}
            onMouseOver={e => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseOut={e => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            <span>@lgmarine_official</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}