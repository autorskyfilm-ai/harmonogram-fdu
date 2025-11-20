import React from 'react';

interface CardProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
  accentColor?: 'purple' | 'blue' | 'pink' | 'green';
}

export const Card: React.FC<CardProps> = ({ children, title, className = "", accentColor = 'purple' }) => {
  const borderColors = {
    purple: 'border-purple-500/30 hover:border-purple-500/50',
    blue: 'border-blue-500/30 hover:border-blue-500/50',
    pink: 'border-pink-500/30 hover:border-pink-500/50',
    green: 'border-green-500/30 hover:border-green-500/50',
  };

  const glowColors = {
    purple: 'group-hover:shadow-[0_0_20px_-5px_rgba(168,85,247,0.15)]',
    blue: 'group-hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.15)]',
    pink: 'group-hover:shadow-[0_0_20px_-5px_rgba(236,72,153,0.15)]',
    green: 'group-hover:shadow-[0_0_20px_-5px_rgba(34,197,94,0.15)]',
  };

  return (
    <div className={`group relative overflow-hidden rounded-2xl border bg-zinc-900/50 backdrop-blur-sm p-6 transition-all duration-300 ${borderColors[accentColor]} ${glowColors[accentColor]} ${className}`}>
      {title && (
        <h3 className={`mb-4 text-lg font-bold tracking-tight text-white font-mono uppercase flex items-center gap-2`}>
          <span className={`w-2 h-2 rounded-full ${accentColor === 'purple' ? 'bg-purple-500' : accentColor === 'blue' ? 'bg-blue-500' : accentColor === 'pink' ? 'bg-pink-500' : 'bg-green-500'}`}></span>
          {title}
        </h3>
      )}
      <div className="relative z-10 text-zinc-300">
        {children}
      </div>
    </div>
  );
};