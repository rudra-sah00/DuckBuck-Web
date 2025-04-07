"use client";

import React, { memo } from 'react';

interface MapEmbedProps {
  city: string;
  country: string;
  zoom?: number;
  width?: string;
  height?: string;
}

/**
 * A reusable component for embedding Google Maps
 * Separated into its own component for better code splitting and lazy loading
 */
const MapEmbed = memo(({ 
  city, 
  country, 
  zoom = 14, 
  width = "100%", 
  height = "100%" 
}: MapEmbedProps) => {
  // Sanitize location parameters to prevent XSS
  const sanitizedCity = encodeURIComponent(city);
  const sanitizedCountry = encodeURIComponent(country);
  
  // Google Maps embed URL with proper parameters
  const mapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.5960965552337!2d77.591299!3d12.971599!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15986765d7d9%3A0xdb7fc83f17402ed8!2s${sanitizedCity}%2C%20${sanitizedCountry}!5e0!3m2!1sen!2sin!4v1641234567890!5m2!1sen!2sin`;

  return (
    <div className="h-48 rounded-xl overflow-hidden bg-white/5" data-testid="map-embed">
      <iframe
        src={mapUrl}
        width={width}
        height={height}
        style={{ border: 0 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={`Map of ${city}, ${country}`}
        aria-label={`Location map showing ${city}, ${country}`}
        allowFullScreen
      />
    </div>
  );
});

// Set display name for React DevTools
MapEmbed.displayName = 'MapEmbed';

export default MapEmbed; 