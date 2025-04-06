import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Linkedin, Twitter, Instagram } from 'lucide-react';
import Header from '../components/Header';

// Memoized components for better performance
const TeamMemberCard = memo(({ member, index }: { 
  member: typeof teamMembers[0]; 
  index: number;
}) => (
  <motion.div 
    key={index}
    variants={itemVariants}
    className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all duration-300 shadow-xl w-full max-w-xs"
  >
    <div className="relative aspect-square overflow-hidden">
      <img 
        src={member.image} 
        alt={member.name} 
        className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-500"
        loading="lazy"
        width="320"
        height="320"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end">
        <div className="p-4">
          <h3 className="text-xl font-bold">{member.name}</h3>
          <p className="text-purple-400 font-medium text-sm">{member.role}</p>
        </div>
      </div>
    </div>
    
    <div className="p-4 space-y-3">
      <p className="text-gray-300 text-xs">{member.bio}</p>
      
      <div className="flex flex-wrap gap-2 pt-1">
        <a 
          href={member.links.linkedin} 
          target="_blank" 
          rel="noopener noreferrer"
          className="p-1.5 rounded-full bg-white/5 hover:bg-blue-800/30 text-gray-300 hover:text-blue-400 transition-colors"
          aria-label="LinkedIn Profile"
        >
          <Linkedin size={16} />
        </a>
        {member.links.twitter && (
          <a 
            href={member.links.twitter} 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-1.5 rounded-full bg-white/5 hover:bg-blue-600/30 text-gray-300 hover:text-blue-400 transition-colors"
            aria-label="Twitter Profile"
          >
            <Twitter size={16} />
          </a>
        )}
        <a 
          href={member.links.instagram} 
          target="_blank" 
          rel="noopener noreferrer"
          className="p-1.5 rounded-full bg-white/5 hover:bg-pink-600/30 text-gray-300 hover:text-pink-400 transition-colors"
          aria-label="Instagram Profile"
        >
          <Instagram size={16} />
        </a>
        <a 
          href={member.links.github} 
          target="_blank" 
          rel="noopener noreferrer"
          className="p-1.5 rounded-full bg-white/5 hover:bg-gray-800/70 text-gray-300 hover:text-white transition-colors"
          aria-label="GitHub Profile"
        >
          <Github size={16} />
        </a>
        {member.links.portfolio && (
          <a 
            href={member.links.portfolio} 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-1.5 rounded-full bg-white/5 hover:bg-purple-600/30 text-gray-300 hover:text-purple-400 transition-colors"
            aria-label="Portfolio Website"
          >
            <ExternalLink size={16} />
          </a>
        )}
      </div>
    </div>
  </motion.div>
));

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
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      damping: 15,
      stiffness: 100
    }
  }
};

const DevelopersPage = () => {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <main className="flex-grow">
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Meet Our Team
              </h1>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                The talented minds behind DuckBuck who are passionate about creating the next generation of voice communication
              </p>
            </motion.div>
            
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center"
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