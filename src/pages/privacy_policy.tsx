import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Lock, UserCheck, Bell, X, ChevronRight } from 'lucide-react';

interface Section {
  id: string;
  title: string;
  icon: JSX.Element;
  summary: string;
  details: string;
}

const sections: Section[] = [
  {
    id: 'collection',
    title: 'Information Collection',
    icon: <Shield className="w-6 h-6" />,
    summary: 'We collect personal information that you provide to us directly.',
    details: 'This includes your name, email address, and any other details you submit through forms or while using our services. We also collect usage data to improve our services and provide a better experience.'
  },
  {
    id: 'usage',
    title: 'How We Use Your Information',
    icon: <Lock className="w-6 h-6" />,
    summary: 'Your information is used to improve our services and provide personalized experiences.',
    details: 'We use your data to enhance our services, provide personalized content, analyze usage patterns, and ensure platform security. We never sell your personal information to third parties.'
  },
  {
    id: 'protection',
    title: 'Data Protection',
    icon: <UserCheck className="w-6 h-6" />,
    summary: 'We implement strict security measures to protect your data.',
    details: 'Our security measures include encryption, secure servers, regular security audits, and strict access controls. We follow industry best practices to keep your information safe.'
  },
  {
    id: 'rights',
    title: 'Your Rights',
    icon: <Bell className="w-6 h-6" />,
    summary: 'You have the right to access, update, or delete your personal information.',
    details: 'You can request access to your personal data, ask for corrections, or request deletion. We respect your privacy rights and will respond to your requests promptly.'
  }
];

export default function PrivacyPolicy() {
  const [selectedSection, setSelectedSection] = useState<Section | null>(null);

  return (
    <>
      <Helmet>
        <title>Privacy Policy - DuckBuck</title>
        <meta
          name="description"
          content="Read DuckBuck's Privacy Policy to learn how we protect your personal information and ensure your privacy."
        />
        <meta name="keywords" content="DuckBuck, Privacy Policy, personal information, data protection" />
        <meta property="og:title" content="Privacy Policy - DuckBuck" />
        <meta
          property="og:description"
          content="Learn about how DuckBuck handles your data, your rights, and the measures we take to protect your privacy."
        />
        <meta property="og:url" content="https://www.duckbuck.app/privacy-policy" />
      </Helmet>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen bg-black/95 py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <motion.h1
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            className="text-5xl font-extrabold text-center bg-gradient-to-r from-violet-400 to-purple-600 bg-clip-text text-transparent mb-12"
          >
            Privacy Policy
          </motion.h1>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-b from-violet-950/30 to-purple-950/30 p-8 rounded-2xl backdrop-blur-sm border border-violet-500/10 shadow-lg"
          >
            <p className="text-gray-300 leading-8 mb-8 text-lg">
              At DuckBuck, we prioritize your privacy and are committed to protecting your personal information.
              This Privacy Policy explains how we collect, use, and safeguard your data.
            </p>

            <div className="grid gap-6">
              {sections.map((section, index) => (
                <motion.div
                  key={section.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setSelectedSection(section)}
                  className="group bg-violet-950/20 p-6 rounded-xl border border-violet-500/10 hover:border-violet-500/30 transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-violet-500/20 rounded-lg text-violet-400 group-hover:text-violet-300 transition-colors">
                        {section.icon}
                      </div>
                      <h2 className="text-xl font-semibold text-white group-hover:text-violet-300 transition-colors">
                        {section.title}
                      </h2>
                    </div>
                    <ChevronRight className="w-5 h-5 text-violet-400 group-hover:text-violet-300 transition-colors" />
                  </div>
                  <p className="mt-4 text-gray-400 group-hover:text-gray-300 transition-colors">
                    {section.summary}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <p className="text-gray-400">
                Questions? Contact us at{' '}
                <a
                  href="mailto:contact@duckbuck.in"
                  className="text-violet-400 hover:text-violet-300 transition-colors"
                >
                  contact@duckbuck.in
                </a>
              </p>
            </div>
          </motion.div>
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selectedSection && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
              onClick={() => setSelectedSection(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-gradient-to-b from-violet-950 to-purple-950 p-8 rounded-2xl max-w-2xl w-full shadow-2xl border border-violet-500/20"
                onClick={e => e.stopPropagation()}
              >
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-violet-500/20 rounded-lg text-violet-400">
                      {selectedSection.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-white">
                      {selectedSection.title}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedSection(null)}
                    className="p-2 hover:bg-violet-500/20 rounded-lg transition-colors"
                  >
                    <X className="w-6 h-6 text-violet-400" />
                  </button>
                </div>
                <p className="text-gray-300 leading-7">
                  {selectedSection.details}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}