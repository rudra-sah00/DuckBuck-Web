import React, { useEffect } from 'react';
import { Download, MessageSquare, Share2 } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const steps = [
  {
    icon: <Download className="h-8 w-8" />,
    title: "Download & Sign Up",
    description: "Get started in seconds with our simple registration process"
  },
  {
    icon: <MessageSquare className="h-8 w-8" />,
    title: "Record Your Message",
    description: "Tap and hold to record crystal-clear voice messages"
  },
  {
    icon: <Share2 className="h-8 w-8" />,
    title: "Share Instantly",
    description: "Send your message to anyone, anywhere in the world"
  }
];

export default function HowItWorks() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <section id="how-it-works" className="py-24 bg-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            How It Works
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Start connecting with friends and family in three simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="relative flex flex-col items-center"
              data-aos="fade-up"
              data-aos-delay={`${index * 200}`}
            >
              <div className="w-16 h-16 rounded-full bg-purple-600 flex items-center justify-center mb-6">
                <div className="text-white">
                  {step.icon}
                </div>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-purple-600 to-transparent"></div>
              )}

              <h3 className="text-xl font-semibold text-white mb-2">
                {step.title}
              </h3>
              <p className="text-gray-400 text-center">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
