import React from 'react';
import { Dumbbell, Flame, Sparkles, Heart, Zap, Home, ArrowUpRight } from 'lucide-react';

export default function Programs({ onLearnMore }) {
  const list = [
    {
      icon: <Flame className="w-6 h-6 text-neonGreen" />,
      title: "Weight Loss Program",
      desc: "Torch body fat efficiently with high-intensity interval routines, caloric deficit plans, and metabolism boosters.",
      highlight: "Fat Burn Focus"
    },
    {
      icon: <Dumbbell className="w-6 h-6 text-electricBlue" />,
      title: "Muscle Building",
      desc: "Hypertrophy training templates, progressive overload scheduling, and high-protein diet guides.",
      highlight: "Strength & Bulk"
    },
    {
      icon: <Sparkles className="w-6 h-6 text-neonGreen" />,
      title: "Yoga & Flexibility",
      desc: "Restore mobility, develop functional flexibility, reduce daily stress levels, and master breathing flow.",
      highlight: "Mind & Mobility"
    },
    {
      icon: <Heart className="w-6 h-6 text-electricBlue" />,
      title: "Cardio Training",
      desc: "Build supreme athletic stamina and improve cardiovascular endurance with structured treadmill and outdoor routines.",
      highlight: "Heart Endurance"
    },
    {
      icon: <Zap className="w-6 h-6 text-neonGreen" />,
      title: "CrossFit",
      desc: "High-intensity athletic conditioning, Olympic lifting integration, and team-based speed circuits.",
      highlight: "Athletic Power"
    },
    {
      icon: <Home className="w-6 h-6 text-electricBlue" />,
      title: "Home Workout",
      desc: "No gym? No problem. High-fidelity bodyweight and resistance band workouts designed for home or travel.",
      highlight: "Zero Equipment"
    }
  ];

  return (
    <section id="programs" className="py-24 relative overflow-hidden">
      {/* Light glow effects */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-electricBlue/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-neonGreen/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <span className="text-xs font-bold text-neonGreen uppercase tracking-widest block">EXPLORE PROGRAMS</span>
            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
              Elite Training Pathways.
            </h2>
            <p className="text-zinc-400 text-sm max-w-lg">
              Explore our range of physical classes and AI-driven schedules crafted to sculpt your ultimate physique.
            </p>
          </div>
          <button 
            onClick={onLearnMore}
            className="flex items-center gap-2 border border-zinc-800 hover:border-neonGreen hover:text-neonGreen text-zinc-300 font-bold px-6 py-3.5 rounded-xl transition-all cursor-pointer text-sm self-start md:self-auto"
          >
            Explore All Programs
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((prog, idx) => (
            <div 
              key={idx}
              className="group relative rounded-2xl glass border border-zinc-900 p-8 hover:bg-zinc-900/40 hover:-translate-y-2 transition-all duration-300 glow-hover-green"
            >
              {/* Highlight badge */}
              <span className="absolute top-6 right-8 text-[9px] font-extrabold tracking-widest text-zinc-500 uppercase">
                {prog.highlight}
              </span>

              {/* Icon Container */}
              <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {prog.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-3 font-montserrat group-hover:text-neonGreen transition-colors">
                {prog.title}
              </h3>

              {/* Description */}
              <p className="text-zinc-400 text-xs md:text-sm leading-relaxed mb-6">
                {prog.desc}
              </p>

              {/* CTA link */}
              <button
                onClick={onLearnMore}
                className="flex items-center gap-1.5 text-xs font-bold text-zinc-300 hover:text-neonGreen transition-colors group-hover:gap-2 duration-300"
              >
                Learn More 
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
