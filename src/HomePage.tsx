import React from "react";
import { Helmet } from "react-helmet"; // Import Helmet to manage the head
import Features from "./components/Features";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Reviews from "./components/Reviews";
import Testimonials from "./components/ReviewCarousel";

const HomePage = () => {
  return (
    <>
      {/* Using Helmet to dynamically set the title and meta description */}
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
        <meta property="og:image" content="URL_TO_YOUR_IMAGE" /> {/* Replace with actual image URL */}
        <meta property="og:url" content="https://www.duckbuck.app" /> {/* Replace with actual URL */}
      </Helmet>

      {/* Main container with full screen layout */}
      <div className="min-h-screen bg-black text-white">
        {/* Hero Section */}
        <section id="hero">
          <Hero />
        </section>

        {/* Features Section */}
        <section id="features">
          <Features />
        </section>

        {/* How It Works Section */}
        <section id="how-it-works">
          <HowItWorks />
        </section>

        {/* Testimonials Section */}
        <section id="testimonials">
          <Testimonials />
        </section>

        {/* Reviews Section */}
        <section id="reviews">
          <Reviews />
        </section>
      </div>
    </>
  );
};

export default HomePage;
