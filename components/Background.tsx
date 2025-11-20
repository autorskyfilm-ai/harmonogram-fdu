import React from 'react';

export const Background: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-zinc-950 pointer-events-none">
      {/* Gradient Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-purple-900/20 rounded-full blur-[100px] opacity-50 animate-pulse" />
      <div className="absolute bottom-[10%] right-[-5%] w-[30rem] h-[30rem] bg-blue-900/20 rounded-full blur-[80px] opacity-40" />
      <div className="absolute top-[40%] left-[30%] w-[20rem] h-[20rem] bg-pink-900/10 rounded-full blur-[60px] opacity-30" />
      
      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-transparent to-zinc-950/90"></div>
    </div>
  );
};