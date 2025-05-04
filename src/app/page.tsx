import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import Features from '@/components/Features';
import Reviews from '@/components/Reviews';
import Footer from '@/components/Footer'; 

export default function Home() { 
  
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Hero />
      <HowItWorks />
      <Features />
      <Reviews />
      <Footer />
    </div>
  );
}

// Static export for homepage - remove force-dynamic to allow static generation
export const dynamic = 'auto';