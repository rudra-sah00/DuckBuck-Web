import React, { memo, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ExternalLink, Github, Linkedin, Twitter, Instagram, Sparkles } from 'lucide-react';
import Header from '../components/Header';

// Animated background component
const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-black opacity-80"></div>
      
      {/* Animated particles */}
      {Array.from({ length: 15 }).map((_, i) => {
        const size = Math.random() * 4 + 1;
        const duration = Math.random() * 20 + 10;
        const initialX = Math.random() * 100;
        const initialY = Math.random() * 100;
        
        return (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-purple-400 rounded-full"
            style={{ 
              width: size, 
              height: size,
              left: `${initialX}%`,
              top: `${initialY}%`,
              filter: 'blur(1px)'
            }}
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
};

// Memoized components for better performance
const TeamMemberCard = memo(({ member, index }: { 
  member: typeof teamMembers[0]; 
  index: number;
}) => {
  // Hover state for enhanced animations
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div 
      key={index}
      variants={itemVariants}
      className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-white/10 transition-all duration-300 shadow-xl w-full max-w-xs"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ 
        y: -10,
        borderColor: 'rgba(168, 85, 247, 0.5)',
        boxShadow: '0 20px 25px -5px rgba(168, 85, 247, 0.1), 0 10px 10px -5px rgba(168, 85, 247, 0.04)'
      }}
    >
      <motion.div 
        className="relative aspect-square overflow-hidden"
        animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <img 
          src={member.image} 
          alt={member.name} 
          className="w-full h-full object-cover object-center"
          loading="lazy"
          width="320"
          height="320"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex items-end">
          <motion.div 
            className="p-4"
            animate={isHovered ? { y: 0, opacity: 1 } : { y: 0, opacity: 1 }}
            initial={{ y: 10, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-xl font-bold">{member.name}</h3>
            <motion.p 
              className="text-purple-400 font-medium text-sm"
              animate={isHovered ? { x: 0 } : { x: 0 }}
              transition={{ duration: 0.2, delay: 0.1 }}
            >
              {member.role}
            </motion.p>
          </motion.div>
        </div>
      </motion.div>
      
      <div className="p-4 space-y-3">
        <p className="text-gray-300 text-xs">{member.bio}</p>
        
        {/* Skills tags */}
        <div className="flex flex-wrap gap-1.5 my-2">
          {member.skills.slice(0, 3).map((skill, i) => (
            <span 
              key={skill} 
              className="text-[10px] px-2 py-0.5 rounded-full bg-purple-900/30 text-purple-300 border border-purple-800/50"
            >
              {skill}
            </span>
          ))}
          {member.skills.length > 3 && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-800/50 text-gray-400">
              +{member.skills.length - 3} more
            </span>
          )}
        </div>
        
        <div className="flex flex-wrap gap-2 pt-1">
          <motion.a 
            href={member.links.linkedin} 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-1.5 rounded-full bg-white/5 hover:bg-blue-800/30 text-gray-300 hover:text-blue-400 transition-colors"
            aria-label="LinkedIn Profile"
            whileHover={{ y: -3, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Linkedin size={16} />
          </motion.a>
          {member.links.twitter && (
            <motion.a 
              href={member.links.twitter} 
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
            href={member.links.instagram} 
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
            href={member.links.github} 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-1.5 rounded-full bg-white/5 hover:bg-gray-800/70 text-gray-300 hover:text-white transition-colors"
            aria-label="GitHub Profile"
            whileHover={{ y: -3, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Github size={16} />
          </motion.a>
          {member.links.portfolio && (
            <motion.a 
              href={member.links.portfolio} 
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
      </div>
      
      {/* Sparkle effect on hover */}
      {isHovered && (
        <motion.div 
          className="absolute top-2 right-2 text-yellow-400"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
        >
          <Sparkles size={16} />
        </motion.div>
      )}
    </motion.div>
  );
});

TeamMemberCard.displayName = 'TeamMemberCard';

const teamMembers = [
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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.5
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      damping: 12,
      stiffness: 80
    }
  }
};

const headingVariants = {
  hidden: { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      damping: 15,
      stiffness: 80,
      delay: 0.2
    }
  }
};

const DevelopersPage = () => {
  const [isMobile, setIsMobile] = useState(false);
  const { scrollY } = useScroll();
  
  // Parallax effect for headings
  const titleY = useTransform(scrollY, [0, 200], [0, -30]);
  const subtitleY = useTransform(scrollY, [0, 200], [0, -20]);
  
  // Check for mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Animated background */}
      <AnimatedBackground />
      
      <main className="flex-grow relative z-10">
        {/* Move content down with larger top padding and add parallax effect */}
        <section className="pt-32 pb-20 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div 
              variants={headingVariants}
              initial="hidden"
              animate="visible"
              className="text-center mb-24"
              style={{ y: isMobile ? 0 : titleY }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="inline-block mb-4"
              >
                <span className="inline-block relative">
                  <motion.span
                    animate={{ rotate: [0, 15, -15, 0] }}
                    transition={{ duration: 5, repeat: Infinity, repeatType: "mirror" }}
                    className="absolute -top-6 -right-6 text-2xl"
                  >
                    ✨
                  </motion.span>
                </span>
              </motion.div>
              
              <motion.h1 
                className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                style={{ backgroundSize: "200% auto" }}
              >
                Meet Our Team
              </motion.h1>
              
              <motion.p 
                className="text-xl text-gray-400 max-w-3xl mx-auto"
                style={{ y: isMobile ? 0 : subtitleY }}
              >
                The talented minds behind DuckBuck who are passionate about creating the next generation of voice communication
              </motion.p>
            </motion.div>
            
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 justify-items-center"
            >
              {teamMembers.map((member, index) => (
                <TeamMemberCard 
                  key={member.name} 
                  member={member} 
                  index={index}
                />
              ))}
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default DevelopersPage; 