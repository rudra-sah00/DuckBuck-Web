"use client";
import React, { useRef, useEffect, useState } from "react";

export const TextHoverEffect = ({
  text,
  gradientColors = {
    start: "#eab308", // yellow
    middle1: "#ef4444", // red
    middle2: "#3b82f6", // blue
    middle3: "#06b6d4", // cyan
    end: "#8b5cf6", // purple
  }
}: {
  text: string;
  duration?: number;
  automatic?: boolean;
  className?: string;
  gradientColors?: {
    start: string;
    middle1: string;
    middle2: string;
    middle3: string;
    end: string;
  };
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  // Auto-animate regardless of device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  // Create a unique ID for each text instance to prevent conflicts
  const uniqueId = `text-effect-${text.replace(/\s+/g, '-').toLowerCase()}`;

  return (
    <svg
      ref={svgRef}
      width="100%"
      height="100%"
      viewBox="0 0 450 150" // Increased viewBox size to prevent cutting off letters
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        {/* Animated gradient that flows continuously */}
        <linearGradient
          id={`textGradient-${uniqueId}`}
          gradientUnits="userSpaceOnUse"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          {/* Continuous animation of the gradient */}
          <animate
            attributeName="x1"
            values="0%;25%;0%"
            dur="7s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="y1"
            values="0%;25%;0%"
            dur="5s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="x2"
            values="100%;75%;100%"
            dur="7s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="y2"
            values="100%;75%;100%"
            dur="5s"
            repeatCount="indefinite"
          />
          
          <stop offset="0%" stopColor={gradientColors.start}>
            <animate
              attributeName="stop-color"
              values={`${gradientColors.start};${gradientColors.middle1};${gradientColors.end};${gradientColors.start}`}
              dur="10s"
              repeatCount="indefinite"
            />
          </stop>
          <stop offset="25%" stopColor={gradientColors.middle1}>
            <animate
              attributeName="stop-color"
              values={`${gradientColors.middle1};${gradientColors.middle2};${gradientColors.start};${gradientColors.middle1}`}
              dur="10s"
              repeatCount="indefinite"
            />
          </stop>
          <stop offset="50%" stopColor={gradientColors.middle2}>
            <animate
              attributeName="stop-color"
              values={`${gradientColors.middle2};${gradientColors.middle3};${gradientColors.middle1};${gradientColors.middle2}`}
              dur="10s"
              repeatCount="indefinite"
            />
          </stop>
          <stop offset="75%" stopColor={gradientColors.middle3}>
            <animate
              attributeName="stop-color"
              values={`${gradientColors.middle3};${gradientColors.end};${gradientColors.middle2};${gradientColors.middle3}`}
              dur="10s"
              repeatCount="indefinite"
            />
          </stop>
          <stop offset="100%" stopColor={gradientColors.end}>
            <animate
              attributeName="stop-color"
              values={`${gradientColors.end};${gradientColors.start};${gradientColors.middle3};${gradientColors.end}`}
              dur="10s"
              repeatCount="indefinite"
            />
          </stop>
        </linearGradient>

        {/* Outer glow filter for strong neon effect */}
        <filter id={`glow-${uniqueId}`} x="-20%" y="-20%" width="140%" height="140%">
          <feFlood floodColor={gradientColors.start} floodOpacity="0.2" result="flood1" />
          <feFlood floodColor={gradientColors.middle2} floodOpacity="0.2" result="flood2" />
          <feMorphology operator="dilate" radius="2" in="SourceGraphic" result="morph" />
          <feComposite in="flood1" in2="morph" operator="in" result="comp1" />
          <feComposite in="flood2" in2="morph" operator="in" result="comp2" />

          <feMerge>
            <feMergeNode in="comp1" />
            <feMergeNode in="comp2" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>

          {/* Additional glow layers */}
          <feGaussianBlur stdDeviation="6" result="blur1" />
          <feGaussianBlur stdDeviation="2" in="SourceGraphic" result="blur2" />
          <feMerge>
            <feMergeNode in="blur1" />
            <feMergeNode in="blur2" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      
      {/* Base text (subtle outline) */}
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        strokeWidth="0.3"
        className="fill-transparent stroke-zinc-800 font-[helvetica] text-7xl font-bold"
        style={{ opacity: 0.3 }}
        letterSpacing="0.05em" // Added letter spacing to help with readability
      >
        {text}
      </text>
      
      {/* Main neon text with flow and glow */}
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        stroke={`url(#textGradient-${uniqueId})`}
        strokeWidth="2"
        filter={`url(#glow-${uniqueId})`}
        className="fill-transparent font-[helvetica] text-7xl font-bold"
        letterSpacing="0.05em"
      >
        {text}
      </text>

      {/* Inner fill for extra brightness */}
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        fill={`url(#textGradient-${uniqueId})`}
        fillOpacity="0.6"
        className="font-[helvetica] text-7xl font-bold"
        letterSpacing="0.05em"
      >
        {text}
      </text>
    </svg>
  );
};
