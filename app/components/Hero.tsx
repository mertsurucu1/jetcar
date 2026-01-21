'use client';

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-white">
      {/* Kapak Görseli */}
      <img
        src="/images/hero.webp"
        alt="Hero Kapak"
        className="absolute inset-0 h-full w-full object-cover object-center select-none pointer-events-none"
        draggable={false}
      />

      {/* İçerik Katmanı */}
      <div className="relative z-20 min-h-[100svh] w-full">
        {/* YAZILAR: Mobilde ortalı, sm+ sol altta */}
        <div
          className="
            absolute
            bottom-28 sm:bottom-28 md:bottom-32
            left-1/2 -translate-x-1/2
            w-[92%] max-w-xl
            text-center
            sm:left-6 sm:-translate-x-0 sm:w-auto sm:max-w-2xl sm:text-left
            md:left-10
          "
        >
          <motion.p
            className="
              text-black/80 font-semibold tracking-widest uppercase
              text-xs sm:text-sm md:text-sm
              mb-3 sm:mb-4
            "
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            THE FUTURE OF WATER PERFORMANCE
          </motion.p>

          <motion.h1
            className="
              text-white font-extrabold leading-[1]
              drop-shadow-[0_6px_18px_rgba(0,0,0,0.35)]
              text-4xl sm:text-5xl md:text-6xl lg:text-7xl
            "
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
          >
            REDEFINING
            <br />
            LUXURY ON
            <br />
            THE WATER
          </motion.h1>
        </div>

        {/* BUTON: Mobilde altta ortalı, md+ sağ altta */}
        <div
          className="
            absolute z-30
            bottom-5
            left-1/2 -translate-x-1/2
            md:left-auto md:translate-x-0 md:bottom-7 md:right-7
          "
        >
          <motion.a
            href="/Jetcar.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="
              relative flex items-center gap-2
              px-4 py-2 sm:px-5 sm:py-2.5
              rounded-full
              text-white font-medium
              text-xs sm:text-sm
              bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600
              shadow-[0_8px_18px_rgba(0,160,255,0.3)]
              overflow-hidden
              whitespace-nowrap
            "
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            {/* Glow */}
            <span className="absolute inset-0 bg-white/15 blur-lg opacity-0 hover:opacity-100 transition-opacity duration-500" />

            <span className="relative z-10">Kataloğu incele</span>

            {/* İndir ikonu */}
            <motion.svg
              className="relative z-10 w-3.5 h-3.5 sm:w-4 sm:h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              animate={{ y: [0, 2, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"
              />
            </motion.svg>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
