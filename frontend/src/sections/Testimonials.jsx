import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  const stories = [
    {
      name: "Sarah Jenkins",
      plan: "Pro Member",
      achievement: "Lost 18 kg & Rebuilt Core",
      beforeWeight: "84 kg",
      afterWeight: "66 kg",
      timeframe: "6 Months",
      review: "AURA's personalized schedules and AI nutrition logs kept me completely accountable. The trainers are highly knowledgeable and the community keeps the energy levels high!",
      imageBefore: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=400",
      imageAfter: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=400",
      rating: 5
    },
    {
      name: "Jordan Miller",
      plan: "Elite Member",
      achievement: "Gained 10 kg Lean Muscle",
      beforeWeight: "68 kg",
      afterWeight: "78 kg",
      timeframe: "8 Months",
      review: "The Olympic lifting workshops with Marcus and the custom macro planner allowed me to break through my strength plateaus. It's the most premium gym space in the city.",
      imageBefore: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400",
      imageAfter: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=400",
      rating: 5
    },
    {
      name: "Liam Brooks",
      plan: "Basic Member",
      achievement: "Reduced Body Fat to 9%",
      beforeWeight: "92 kg",
      afterWeight: "81 kg",
      timeframe: "4 Months",
      review: "Incredible facility! Even with the basic package, the mobile app calorie tools and initial trainer layout setup gave me everything I needed to smash my fat loss targets.",
      imageBefore: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=400",
      imageAfter: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=400",
      rating: 5
    }
  ];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? stories.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === stories.length - 1 ? 0 : prev + 1));
  };

  const current = stories[activeIdx];

  return (
    <section id="testimonials" className="py-24 bg-zinc-950/20 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-electricBlue/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-neonGreen uppercase tracking-widest block">SUCCESS STORIES</span>
          <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
            Redefined Lifestyles.
          </h2>
          <p className="text-zinc-400 text-sm">
            Read real accounts of body recompositions, weight shifts, and mental breakthroughs achieved at AURA.
          </p>
        </div>

        {/* Carousel Outer Container */}
        <div className="relative max-w-5xl mx-auto">
          {/* Main Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-zinc-900/30 border border-zinc-900 rounded-3xl p-6 md:p-10 glass transition-all">
            
            {/* Left: Transformation Cards (Before / After) */}
            <div className="lg:col-span-5 space-y-4">
              <span className="text-[10px] font-bold tracking-widest text-zinc-500 uppercase block">TRANSFORMATION MATRIX</span>
              
              <div className="grid grid-cols-2 gap-4">
                {/* Before Image */}
                <div className="relative group">
                  <div className="overflow-hidden rounded-xl border border-zinc-800 h-48">
                    <img 
                      src={current.imageBefore} 
                      alt="Before" 
                      className="w-full h-full object-cover grayscale brightness-75 hover:scale-105 transition-transform"
                    />
                  </div>
                  <span className="absolute bottom-2 left-2 bg-zinc-950/80 border border-zinc-800 text-zinc-400 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded">
                    Before: {current.beforeWeight}
                  </span>
                </div>

                {/* After Image */}
                <div className="relative group">
                  <div className="overflow-hidden rounded-xl border border-zinc-800 h-48 shadow-[0_0_15px_rgba(57,255,20,0.1)]">
                    <img 
                      src={current.imageAfter} 
                      alt="After" 
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </div>
                  <span className="absolute bottom-2 left-2 bg-neonGreen text-black text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded shadow-lg">
                    After: {current.afterWeight}
                  </span>
                </div>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 gap-2 bg-zinc-950/50 border border-zinc-900 p-3.5 rounded-xl text-center">
                <div>
                  <span className="text-[9px] font-bold text-zinc-500 block uppercase">TIMEFRAME</span>
                  <span className="text-xs font-bold text-white mt-0.5 block">{current.timeframe}</span>
                </div>
                <div className="border-l border-zinc-900">
                  <span className="text-[9px] font-bold text-zinc-500 block uppercase">ACHIEVEMENT</span>
                  <span className="text-xs font-bold text-neonGreen mt-0.5 block">{current.achievement.split(' ')[0]} {current.achievement.split(' ').slice(1).join(' ')}</span>
                </div>
              </div>
            </div>

            {/* Right: Testimonial details */}
            <div className="lg:col-span-7 flex flex-col justify-between h-full space-y-6 lg:pl-6">
              
              <div className="space-y-4">
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                {/* Review */}
                <div className="relative">
                  <Quote className="w-12 h-12 text-neonGreen/10 absolute -top-4 -left-4 pointer-events-none" />
                  <p className="text-zinc-200 text-sm md:text-base italic leading-relaxed relative z-10 pl-2">
                    "{current.review}"
                  </p>
                </div>
              </div>

              {/* Member profile info */}
              <div className="flex items-center justify-between border-t border-zinc-900 pt-6">
                <div>
                  <h4 className="text-base font-bold text-white font-montserrat">{current.name}</h4>
                  <span className="text-[10px] font-semibold text-zinc-500 uppercase tracking-widest mt-1 block">
                    {current.plan}
                  </span>
                </div>
                
                {/* Controls */}
                <div className="flex gap-2">
                  <button 
                    onClick={handlePrev}
                    className="p-2.5 rounded-lg border border-zinc-800 hover:border-neonGreen hover:text-neonGreen text-zinc-400 transition-colors bg-zinc-950/60"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={handleNext}
                    className="p-2.5 rounded-lg border border-zinc-800 hover:border-neonGreen hover:text-neonGreen text-zinc-400 transition-colors bg-zinc-950/60"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

            </div>

          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-1.5 mt-8">
            {stories.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIdx(idx)}
                className={`h-2 rounded-full transition-all ${
                  activeIdx === idx ? 'w-8 bg-neonGreen' : 'w-2 bg-zinc-800'
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
