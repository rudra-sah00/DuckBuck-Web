"use client";

import React, { memo, useState, useEffect, useRef, useCallback } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Linkedin, Twitter, Instagram, Sparkles, Mail } from 'lucide-react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { ErrorBoundary } from 'react-error-boundary';

// Define interfaces for improved type safety
interface SocialLinks {
  github: string;
  linkedin: string;
  twitter?: string;
  instagram: string;
  reddit?: string;
  portfolio?: string;
}

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  skills: string[];
  links: SocialLinks;
}

// Team members data
const teamMembers: TeamMember[] = [
  {
    name: "Rudra Narayana Sahoo",
    role: "Full Stack Developer",
    bio: "Passionate full stack developer focused on creating performant and beautiful applications that solve real problems.",
    image: "/dev1.jpg",
    skills: ["Web Development", "Mobile Apps", "UI/UX", "Cloud Solutions", "APIs"],
    links: {
      github: "https://github.com/rudra-sah00",
      linkedin: "https://www.linkedin.com/in/rudra-narayana-sahoo-695342288",
      twitter: "https://x.com/Rudra7555",
      instagram: "https://www.instagram.com/rudra.sah00/",
      reddit: "https://www.reddit.com/user/Rudra7555/",
      portfolio: "https://rudrasahoo.me"
    }
  },
  {
    name: "Smruti",
    role: "Backend Developer",
    bio: "Specialized in building robust backend systems that power modern applications with security and performance in mind.",
    image: "/dev2.jpg",
    skills: ["Server Architecture", "Databases", "API Design", "Microservices", "DevOps"],
    links: {
      github: "https://github.com/smrutisurekha9090",
      linkedin: "https://www.linkedin.com/in/smruti-surekha-sahoo-499365216/",
      instagram: "https://www.instagram.com/lyfwithsmruti/"
    }
  },
  {
    name: "Prajna",
    role: "UI/UX Designer",
    bio: "Creative designer with a focus on intuitive user experiences that combine beautiful aesthetics with functional design principles.",
    image: "/dev3.jpg",
    skills: ["Visual Design", "User Research", "Prototyping", "Interaction Design", "Branding"],
    links: {
      github: "https://github.com/Prajna1115",
      linkedin: "https://www.linkedin.com/in/prajna-parimita-sahoo-b79068199/",
      instagram: "https://www.instagram.com/pragz.says/"
    }
  },
  {
    name: "Ritesh Panda",
    role: "Digital Marketing",
    bio: "Strategic digital marketing specialist focusing on growth, brand awareness, and audience engagement through innovative campaigns.",
    image: "/dev4.jpeg",
    skills: ["Social Media Marketing", "SEO", "Content Strategy", "Analytics", "Brand Development"],
    links: {
      github: "https://github.com/riteshpanda",
      linkedin: "https://www.linkedin.com/in/riteshpanda17/",
      instagram: "https://www.instagram.com/riteshpanda_/"
    }
  }
];

// Error fallback component for ErrorBoundary
const ErrorFallback = ({ error, resetErrorBoundary }: { error: Error, resetErrorBoundary: () => void }) => (
  <div className="rounded-xl bg-red-950/20 border border-red-500/50 p-4 text-center" role="alert">
    <div className="text-lg font-semibold text-white mb-2">Something went wrong</div>
    <p className="text-gray-300 text-sm mb-3">We couldn't load this component</p>
    <button 
      onClick={resetErrorBoundary}
      className="px-4 py-2 bg-red-600/30 hover:bg-red-600/50 rounded-lg text-white transition-colors"
      data-testid="reset-error-btn"
    >
      Try again
    </button>
  </div>
);

// Dynamically import the animated background to reduce initial load time
const AnimatedBackground = dynamic(() => Promise.resolve(memo(() => {
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);
  
  if (!isMounted) return null;
  
  return (
    <div className="fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-black opacity-80"></div>
      
      {/* Reduced number of particles for better performance */}
      {Array.from({ length: 8 }).map((_, i) => {
        const size = Math.random() * 4 + 1;
        const duration = Math.random() * 20 + 10;
        const initialX = Math.random() * 100;
        const initialY = Math.random() * 100;
        
        return (
          <motion.div
            key={i}
            className="absolute bg-purple-400 rounded-full"
            style={{ 
              width: size, 
              height: size,
              left: `${initialX}%`,
              top: `${initialY}%`,
              filter: 'blur(1px)'
            }}
            initial={{ opacity: 0 }}
            animate={{
              y: [0, -150, 0],
              x: [0, Math.random() * 100 - 50, 0],
              opacity: [0, 0.8, 0]
            }}
            transition={{
              duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5
            }}
          />
        );
      })}
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-black/50 to-black"></div>
    </div>
  );
})), { ssr: false });

// Animation variants for consistent animations
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    }
  }
};

// Social links component with memoization
const SocialLinks = memo(({ links, className = "" }: { links: SocialLinks, className?: string }) => (
  <div className={`flex flex-wrap gap-2 ${className}`} data-testid="social-links">
    <motion.a 
      href={links.linkedin} 
      target="_blank" 
      rel="noopener noreferrer"
      className="p-1.5 rounded-full bg-white/5 hover:bg-blue-800/30 text-gray-300 hover:text-blue-400 transition-colors"
      aria-label="LinkedIn Profile"
      whileHover={{ y: -3, scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <Linkedin size={16} />
    </motion.a>
    {links.twitter && (
      <motion.a 
        href={links.twitter} 
        target="_blank" 
        rel="noopener noreferrer"
        className="p-1.5 rounded-full bg-white/5 hover:bg-blue-600/30 text-gray-300 hover:text-blue-400 transition-colors"
        aria-label="Twitter Profile"
        whileHover={{ y: -3, scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Twitter size={16} />
      </motion.a>
    )}
    <motion.a 
      href={links.instagram} 
      target="_blank" 
      rel="noopener noreferrer"
      className="p-1.5 rounded-full bg-white/5 hover:bg-pink-600/30 text-gray-300 hover:text-pink-400 transition-colors"
      aria-label="Instagram Profile"
      whileHover={{ y: -3, scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <Instagram size={16} />
    </motion.a>
    <motion.a 
      href={links.github} 
      target="_blank" 
      rel="noopener noreferrer"
      className="p-1.5 rounded-full bg-white/5 hover:bg-gray-800/70 text-gray-300 hover:text-white transition-colors"
      aria-label="GitHub Profile"
      whileHover={{ y: -3, scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <Github size={16} />
    </motion.a>
    {links.portfolio && (
      <motion.a 
        href={links.portfolio} 
        target="_blank" 
        rel="noopener noreferrer"
        className="p-1.5 rounded-full bg-white/5 hover:bg-purple-600/30 text-gray-300 hover:text-purple-400 transition-colors"
        aria-label="Portfolio Website"
        whileHover={{ y: -3, scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ExternalLink size={16} />
      </motion.a>
    )}
  </div>
));

SocialLinks.displayName = 'SocialLinks';

// Skills component with memoization
const SkillsTags = memo(({ skills }: { skills: string[] }) => (
  <div className="flex flex-wrap gap-1.5 my-2" data-testid="skills-tags">
    {skills.slice(0, 3).map((skill) => (
      <span 
        key={skill} 
        className="text-[10px] sm:text-xs px-2 py-0.5 rounded-full bg-purple-900/30 text-purple-300 border border-purple-800/50"
      >
        {skill}
      </span>
    ))}
    {skills.length > 3 && (
      <span className="text-[10px] sm:text-xs px-2 py-0.5 rounded-full bg-gray-800/50 text-gray-400">
        +{skills.length - 3} more
      </span>
    )}
  </div>
));

SkillsTags.displayName = 'SkillsTags';

// Memoized team member card for better performance
const TeamMemberCard = memo(({ member, index }: { 
  member: TeamMember; 
  index: number;
}) => {
  // Hover state for enhanced animations using useCallback
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  
  const handleHoverStart = useCallback(() => {
    setIsHovered(true);
  }, []);
  
  const handleHoverEnd = useCallback(() => {
    setIsHovered(false);
  }, []);

  return (
    <motion.div 
      ref={cardRef}
      variants={itemVariants}
      className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-white/10 transition-all duration-300 shadow-xl w-full"
      initial="hidden"
      animate="visible"
      onHoverStart={handleHoverStart}
      onHoverEnd={handleHoverEnd}
      whileHover={{ 
        y: -10,
        borderColor: 'rgba(168, 85, 247, 0.5)',
        boxShadow: '0 20px 25px -5px rgba(168, 85, 247, 0.1), 0 10px 10px -5px rgba(168, 85, 247, 0.04)'
      }}
      data-testid={`team-member-card-${index}`}
    >
      <motion.div 
        className="relative aspect-square overflow-hidden"
        animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <Image 
          src={member.image} 
          alt={`Photo of ${member.name}`}
          className="object-cover object-center"
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          priority={index < 2}
        />
      </motion.div>
      
      <div className="p-4 sm:p-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-1">{member.name}</h3>
            <p className="text-purple-400 text-xs sm:text-sm mb-2">{member.role}</p>
          </div>
          <SocialLinks links={member.links} />
        </div>
        
        <p className="text-gray-300 text-xs sm:text-sm mb-3">{member.bio}</p>
        <SkillsTags skills={member.skills} />
      </div>
    </motion.div>
  );
});

TeamMemberCard.displayName = 'TeamMemberCard';

// Main Developers Page Component
export default function DevelopersPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <div ref={containerRef} className="min-h-screen relative">
        <AnimatedBackground />
        
        <div className="relative z-10 pt-16 sm:pt-20 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-16"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 sm:mb-4">
              Meet Our Team
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto px-4">
              The talented individuals behind DuckBuck who are passionate about creating amazing experiences.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 max-w-7xl mx-auto"
          >
            {teamMembers.map((member, index) => (
              <TeamMemberCard key={member.name} member={member} index={index} />
            ))}
          </motion.div>
        </div>
      </div>
    </ErrorBoundary>
  );
} 