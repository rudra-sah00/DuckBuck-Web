import { Helmet } from "react-helmet-async";
import Features from "./components/features/Features";
import Hero from "./components/Hero"; 
import Reviews from "./components/Reviews";
import ReviewCarousel from "./components/ReviewCarousel";
import HowItWorks from "./components/HowItWorks";

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>Welcome to DuckBuck - The Future of Voice Messaging</title>
        <meta
          name="description"
          content="DuckBuck is an innovative platform for voice messaging that helps you connect instantly with people around the world."
        />
        <meta name="keywords" content="DuckBuck, Voice Messaging, Chat, Global Communication" />
        <meta property="og:title" content="DuckBuck - The Future of Voice Messaging" />
        <meta
          property="og:description"
          content="DuckBuck allows you to send voice messages instantly, bridging the communication gap worldwide."
        />
        <meta property="og:url" content="https://www.duckbuck.app" /> {/* Replace with actual URL */}
      </Helmet>

      <div className="min-h-screen bg-black text-white relative">
        <section id="hero" className="relative z-10">
          <Hero />
        </section>

        <section id="how-it-works" className="relative z-20 py-20">
          <HowItWorks />
        </section>

        <section id="features" className="relative z-20 py-20">
          <Features />
        </section>

        <section id="testimonials" className="relative z-20 py-20">
          <ReviewCarousel />
        </section>

        <section id="reviews" className="relative z-20 py-20">
          <Reviews />
        </section>
      </div>
    </>
  );
};

export default HomePage;
