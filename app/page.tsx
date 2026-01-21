import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedModel from './components/FeaturedModel';
import ColorPalette from './components/ColorPalette';
import GoldSeries from './components/GoldSeries';
import SpecialCollections from './components/SpecialCollections';
import TacticalSeries from './components/TacticalSeries';
import ComingSoon from './components/ComingSoon';
import GlobalService from './components/GlobalService';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-summer-cream">
      <Navbar />
      <Hero />
      <FeaturedModel />
      <ColorPalette />
      <GoldSeries />
      <SpecialCollections />
      <TacticalSeries />
      <ComingSoon />
      <GlobalService />
      <Reviews />
      <ContactForm />
      <Footer />
    </main>
  );
}
