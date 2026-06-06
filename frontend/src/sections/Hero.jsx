import React, { useState, useEffect } from 'react';
import { ArrowRight, Play, Award, ShieldCheck, Users } from 'lucide-react';

export default function Hero({ onStartJourney }) {
  const [members, setMembers] = useState(0);
  const [trainers, setTrainers] = useState(0);
  const [success, setSuccess] = useState(0);

  useEffect(() => {
    const duration = 2000; // 2 seconds animation
    const steps = 50;
    const stepTime = duration / steps;

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      setMembers(Math.min(Math.floor((10000 / steps) * currentStep), 10000));
      setTrainers(Math.min(Math.floor((500 / steps) * currentStep), 500));
      setSuccess(Math.min(Math.floor((98 / steps) * currentStep), 98));

      if (currentStep >= steps) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      id="home-hero"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden grid-bg"
    >
      {/* Background Image & Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `linear-gradient(to bottom, rgba(9, 9, 11, 0.4), rgba(9, 9, 11, 0.95)), url('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1920')` 
        }}
      />
      
      {/* Dynamic Ambient Glow lights */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neonGreen/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-electricBlue/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-20 flex flex-col items-center text-center">
        {/* Sub-pill header */}
        <div className="inline-flex items-center gap-2 bg-zinc-900/80 border border-zinc-800 rounded-full px-4 py-1.5 mb-8 animate-float">
          <span className="w-2.5 h-2.5 bg-neonGreen rounded-full animate-ping" />
          <span className="text-xs font-semibold text-zinc-300 tracking-wide">
            WELCOME TO THE FUTURE OF FITNESS
          </span>
        </div>

        {/* Large Headline */}
        <h1 className="font-montserrat font-extrabold text-5xl md:text-8xl tracking-tight text-white max-w-5xl leading-tight">
          Transform Your Body.<br />
          <span className="bg-gradient-to-r from-neonGreen to-electricBlue bg-clip-text text-transparent text-glow-green">
            Transform Your Life.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mt-8 font-inter">
          Personalized training, AI-driven nutrition plans, and state-of-the-art fitness tracking designed for everyone.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-10 w-full sm:w-auto">
          <button 
            onClick={onStartJourney}
            className="flex items-center justify-center gap-2 bg-neonGreen hover:bg-[#ccff00] text-black font-black text-base px-8 py-4 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-[0_0_20px_rgba(57,255,20,0.35)] hover:shadow-[0_0_30px_rgba(57,255,20,0.6)] cursor-pointer"
          >
            Start Your Journey
            <ArrowRight className="w-5 h-5" />
          </button>
          
          <button 
            onClick={onStartJourney}
            className="flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white font-bold text-base px-8 py-4 rounded-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-white" />
            Join Now
          </button>
        </div>

        {/* Stats Counter Section */}
        <div className="grid grid-cols-3 gap-4 md:gap-12 mt-20 max-w-4xl w-full border-t border-zinc-900 pt-10">
          <div className="flex flex-col items-center">
            <span className="font-montserrat font-extrabold text-3xl md:text-5xl text-white">
              {(members / 1000).toFixed(0)}K+
            </span>
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-zinc-500 mt-2 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-neonGreen" /> Members
            </span>
          </div>

          <div className="flex flex-col items-center border-x border-zinc-900 px-4">
            <span className="font-montserrat font-extrabold text-3xl md:text-5xl text-white">
              {trainers}+
            </span>
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-zinc-500 mt-2 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-electricBlue" /> Trainers
            </span>
          </div>

          <div className="flex flex-col items-center">
            <span className="font-montserrat font-extrabold text-3xl md:text-5xl text-white">
              {success}%
            </span>
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-zinc-500 mt-2 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-neonGreen" /> Success Rate
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
