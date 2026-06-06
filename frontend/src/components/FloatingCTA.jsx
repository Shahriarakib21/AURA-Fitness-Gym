import React, { useState, useEffect } from 'react';
import { Sparkles, Calendar } from 'lucide-react';

export default function FloatingCTA({ onClick }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 left-6 z-40 animate-fade-in hidden md:block">
      <button
        onClick={onClick}
        className="flex items-center gap-2 bg-zinc-950/80 backdrop-blur-md text-white border border-neonGreen hover:bg-neonGreen hover:text-black font-semibold px-4 py-3 rounded-full shadow-[0_0_15px_rgba(57,255,20,0.15)] hover:shadow-[0_0_25px_rgba(57,255,20,0.4)] transition-all duration-300 transform hover:-translate-y-1 text-sm group"
      >
        <Calendar className="w-4 h-4 text-neonGreen group-hover:text-black transition-colors" />
        <span>Book Personal Session</span>
        <span className="bg-neonGreen text-black text-[9px] font-black uppercase px-1.5 py-0.5 rounded-full ml-1 animate-pulse group-hover:bg-black group-hover:text-neonGreen">
          Active
        </span>
      </button>
    </div>
  );
}
