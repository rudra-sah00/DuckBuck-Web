import Header from '@/components/Header';
import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import Features from '@/components/Features';
import Reviews from '@/components/Reviews';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Header />
      <div className="pt-16">
        <Hero />
      </div>
      <HowItWorks />
      <Features />
      <Reviews />
      <Footer />
    </div>
  );
} 