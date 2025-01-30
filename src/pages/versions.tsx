import React from 'react';
import { Helmet } from 'react-helmet'; // Import Helmet for managing the head
import { Timer, Check, ArrowUp, GitBranch } from 'lucide-react';
import versionData from '../versions.json';

const formatDate = (dateString: string) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date(dateString));
};

const ProgressIndicator: React.FC<{ progress: number }> = ({ progress }) => (
  <div className="relative h-full w-1.5 bg-gray-800 rounded-full overflow-hidden">
    <div
      className="absolute bottom-0 w-full bg-gradient-to-t from-[#3366FF] to-[#00D4FF]
                 transition-all duration-500 ease-in-out
                 after:absolute after:inset-0 after:bg-gradient-to-t 
                 after:from-transparent after:via-white/20 after:to-transparent
                 after:animate-pulse"
      style={{ height: `${progress}%` }}
    />
  </div>
);

const StatusBadge: React.FC<{ status: string }> = ({ status }) => (
  <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm
                   ${status === 'completed' 
                     ? 'bg-green-500/20 text-green-400' 
                     : 'bg-blue-500/20 text-[#00D4FF] animate-pulse'}`}>
    {status === 'completed' ? <Check className="w-4 h-4" /> : <Timer className="w-4 h-4" />}
    <span>{status === 'completed' ? 'Completed' : 'In Progress'}</span>
  </div>
);

const VersionCard: React.FC<{ version: any; isFirst: boolean }> = ({ version, isFirst }) => (
  <div className="flex gap-6 relative">
    {/* Progress bar */}
    <div className="absolute left-[15px] top-0 bottom-0 w-1.5">
      <ProgressIndicator progress={version.progress} />
    </div>
    
    {/* Version content */}
    <div className="relative z-10">
      <div className={`w-8 h-8 rounded-full flex items-center justify-center
                      ${isFirst ? 'bg-[#3366FF]' : 'bg-gray-800'}
                      transition-transform duration-500 ease-in-out
                      hover:scale-110`}>
        <GitBranch className={`w-4 h-4 ${isFirst ? 'text-white' : 'text-gray-400'}`} />
      </div>
    </div>
    
    <div className="flex-1 mb-6">
      <div className="group p-6 rounded-xl bg-gray-800/50 backdrop-blur-sm
                    transition-all duration-500 ease-in-out
                    hover:transform hover:scale-105
                    hover:shadow-lg hover:shadow-[#3366FF]/10
                    hover:bg-gray-800/70">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-white group-hover:text-[#00D4FF]
                       transition-colors duration-500">
            {version.name}
          </h3>
          <StatusBadge status={version.status} />
        </div>
        
        <p className="text-gray-400 mb-4">
          {version.status === 'completed' 
            ? `Completed on ${formatDate(version.completionDate)}`
            : `Started on ${formatDate(version.startDate)}`}
        </p>
        
        <div className="space-y-2">
          {version.changes.map((change: string, index: number) => (
            <div key={index} className="flex items-center gap-3 text-gray-300">
              <div className="w-1 h-1 rounded-full bg-[#00D4FF]" />
              <span>{change}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default function Version() {
  return (
    <>
      {/* Helmet for managing the head */}
      <Helmet>
        <title>Development Timeline - DuckBuck</title>
        <meta
          name="description"
          content="Explore the development timeline of DuckBuck, with updates on new versions, features, and progress."
        />
        <meta name="keywords" content="DuckBuck, development timeline, version updates, features, progress" />
        <meta property="og:title" content="Development Timeline - DuckBuck" />
        <meta
          property="og:description"
          content="Stay updated with the latest developments and version updates of DuckBuck on our development timeline."
        />
        <meta property="og:image" content="URL_TO_YOUR_IMAGE" /> {/* Replace with your image URL */}
        <meta property="og:url" content="https://www.duckbuck.app/versions" /> {/* Replace with your URL */}
      </Helmet>

      <div className="max-w-3xl mx-auto px-6 pt-20">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#3366FF] to-[#00D4FF] 
                         bg-clip-text text-transparent">
            Development Timeline
          </h1>
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-lg bg-[#3366FF]/10 
                          border border-[#3366FF]/20">
            <Timer className="w-5 h-5 text-[#00D4FF] animate-pulse" />
            <span className="text-[#00D4FF]">
              Development Status: {versionData.currentStatus.phase}
            </span>
            <span className="text-sm text-gray-400">
              (Updated: {formatDate(versionData.currentStatus.lastUpdated)})
            </span>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {versionData.versions.map((version, index) => (
            <VersionCard 
              key={version.name} 
              version={version} 
              isFirst={index === 0}
            />
          ))}
        </div>
      </div>
    </>
  );
}
