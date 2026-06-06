import React from 'react';
import { ArrowLeft, Star, Award, Calendar, ShieldCheck, Heart, Users } from 'lucide-react';

export default function TrainerProfilePage({ trainer, onBack, onBookTrainer }) {
  if (!trainer) return null;

  return (
    <div className="min-h-screen bg-zinc-950 pt-24 pb-16 px-4 md:px-8 relative grid-bg">
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-neonGreen/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        
        {/* Back control */}
        <button 
          onClick={onBack}
          className="text-zinc-400 hover:text-white font-bold text-xs flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Coaches
        </button>

        {/* Coach Header Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-zinc-900/40 border border-zinc-900 rounded-3xl p-6 md:p-8 glass">
          
          {/* Circular Image (col 4) */}
          <div className="md:col-span-4 flex justify-center">
            <div className="relative w-44 h-44 rounded-full overflow-hidden border-4 border-zinc-800 shadow-2xl">
              <img 
                src={trainer.image} 
                alt={trainer.name} 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Details (col 8) */}
          <div className="md:col-span-8 space-y-4 text-center md:text-left">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-neonGreen uppercase tracking-widest bg-neonGreen/10 px-3 py-1 rounded-full inline-block">
                {trainer.specialty}
              </span>
              <h1 className="text-3xl font-black text-white font-montserrat mt-2">
                {trainer.name}
              </h1>
              <p className="text-zinc-400 text-xs">{trainer.experience}</p>
            </div>

            <p className="text-zinc-300 text-xs md:text-sm leading-relaxed">
              {trainer.bio}
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs pt-2">
              <div className="flex items-center gap-1 text-zinc-400">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span className="font-bold text-white">{trainer.rating.toFixed(1)} rating</span>
              </div>
              <span className="text-zinc-800">|</span>
              <div className="flex items-center gap-1 text-zinc-400">
                <Users className="w-4 h-4 text-electricBlue" />
                <span className="font-semibold text-white">400+ clients helped</span>
              </div>
            </div>
          </div>

        </div>

        {/* Career highlights & Booking */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Highlights Checklist (col 7) */}
          <div className="md:col-span-7 glass border border-zinc-900 rounded-3xl p-6 space-y-6">
            <h3 className="text-base font-bold text-white font-montserrat border-b border-zinc-900 pb-3">
              Specialties & Certificates
            </h3>

            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <div className="p-2 bg-zinc-900 border border-zinc-850 rounded-lg text-neonGreen">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-100">National Strength & Conditioning License</h4>
                  <p className="text-[10px] text-zinc-500 mt-0.5">High-tier accreditation specializing in functional exercise physiology.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="p-2 bg-zinc-900 border border-zinc-850 rounded-lg text-neonGreen">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-100">Injury Management & Active Recovery</h4>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Focuses on building joint alignment, posture corrections, and mobility retention.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="p-2 bg-zinc-900 border border-zinc-850 rounded-lg text-neonGreen">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-100">Precision Nutrition Planning</h4>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Assesses hydration status, metabolic expenditure levels, and carbohydrate cycles.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Schedule Booking Box (col 5) */}
          <div className="md:col-span-5 bg-zinc-905 border border-zinc-900 rounded-3xl p-6 flex flex-col justify-between text-center space-y-6">
            <div className="space-y-3">
              <h3 className="text-base font-bold text-white font-montserrat">
                Ready to Work?
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Connect for a dedicated 1-on-1 personal session. We will align your weights, review your current diet trackers, and establish week-one milestones.
              </p>
            </div>

            <button
              onClick={() => onBookTrainer(trainer)}
              className="w-full bg-neonGreen hover:bg-[#ccff00] text-black font-black text-xs py-3.5 rounded-xl transition-all shadow-[0_0_15px_rgba(57,255,20,0.2)] flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Calendar className="w-4 h-4" /> Book Session Now
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
