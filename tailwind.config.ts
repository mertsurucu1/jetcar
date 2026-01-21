import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Yaz Renkleri
        'summer-orange': '#FF6B35',
        'summer-coral': '#FF7F50',
        'summer-peach': '#FFAB76',
        'summer-yellow': '#FFD93D',
        'summer-sand': '#F4E4BA',
        'summer-cream': '#FFF8E7',
        // Deniz Renkleri
        'ocean-blue': '#00B4D8',
        'ocean-light': '#90E0EF',
        'ocean-deep': '#0077B6',
        'sky-blue': '#48CAE4',
        'aqua': '#00CED1',
        // Tropikal Yeşiller
        'tropical-green': '#2ECC71',
        'palm-green': '#27AE60',
        'mint-fresh': '#1ABC9C',
        'lime': '#A8E6CF',
        // Gold Series (Değişmedi)
        'gold': '#D4AF37',
        'gold-imperial': '#FFD700',
        'gold-warm': '#E4B400',
        'gold-dark': '#B8860B',
        'black-gold': '#0D0D0D',
        'black-onyx': '#0A0A0A',
        // Arka Plan
        'bg-light': '#FFF8E7',
        'bg-sand': '#F5E6D3',
        'bg-warm': '#FFF5EB',
        'bg-dark': '#0F0F0F',
        'bg-card': '#1A1A1A',
        // Legacy (uyumluluk için)
        'jet-black': '#0A0A0A',
        'shadow-black': '#1C1C1C',
        // Accent
        'pink-summer': '#FD79A8',
        'purple-sunset': '#A29BFE',
      },
      fontFamily: {
        montserrat: ['Montserrat', 'sans-serif'],
        poppins: ['Poppins Local', 'Poppins', 'sans-serif'],
        exo: ['Exo 2', 'Montserrat', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'wave': 'wave 4s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(255, 107, 53, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(255, 107, 53, 0.6)' },
        },
        wave: {
          '0%, 100%': { transform: 'translateX(0) translateY(0)' },
          '25%': { transform: 'translateX(10px) translateY(-5px)' },
          '50%': { transform: 'translateX(0) translateY(-10px)' },
          '75%': { transform: 'translateX(-10px) translateY(-5px)' },
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #f5d76e 50%, #D4AF37 100%)',
        'summer-gradient': 'linear-gradient(135deg, #FF6B35 0%, #FFD93D 50%, #FF7F50 100%)',
        'ocean-gradient': 'linear-gradient(135deg, #00B4D8 0%, #90E0EF 50%, #0077B6 100%)',
      },
    },
  },
  plugins: [],
};
export default config;
