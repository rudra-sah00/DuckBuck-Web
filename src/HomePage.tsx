import React from "react";
import { Helmet } from "react-helmet-async"; // Import Helmet to manage the head
import Features from "./components/features/Features";
import Hero from "./components/Hero"; 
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
