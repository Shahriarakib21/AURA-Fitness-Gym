import React from 'react';
import { Download, Sparkles, Flame, Droplet, Dumbbell, TrendingUp } from 'lucide-react';

export default function AppPromo() {
  const features = [
    { title: "Real-time Workout Tracking", desc: "Log sets, reps, and rest times. Sync immediately with local cardio machinery." },
    { title: "AI-Powered Meal Plans", desc: "Scan meals, track macros, and get dynamic nutrition corrections on the go." },
    { title: "Progress Analytics", desc: "High-resolution charts visualizing weight trends, fat percentages, and volume lift rates." }
  ];

  return (
    <section id="app-promo" className="py-24 bg-zinc-950/40 relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-neonGreen/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Product Features & Downloads */}
          <div className="space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-neonGreen uppercase tracking-widest block">AURA MOBILE APP</span>
              <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
                Your Progress.<br />
                <span className="bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
                  Right in Your Pocket.
                </span>
              </h2>
              <p className="text-zinc-400 text-sm md:text-base leading-relaxed pt-2">
                Download the companion app to sync workouts, log nutrition instantly, scan exercise machinery, and coordinate schedules directly with your personal trainer.
              </p>
            </div>

            {/* Feature Checklist */}
            <div className="space-y-4 pt-4 border-t border-zinc-900">
              {features.map((f, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-neonGreen shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-zinc-100">{f.title}</h4>
                    <p className="text-xs text-zinc-500 mt-1 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Download Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              {/* App Store */}
              <a 
                href="#" 
                className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-white py-3 px-5 rounded-xl transition-all shadow-lg"
              >
                {/* SVG Apple Logo */}
                <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24">
                  <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.1,16.67C20.08,16.74 19.67,18.11 18.71,19.5M15.97,4.17C16.63,3.37 17.07,2.28 16.95,1C16,1.04 14.9,1.6 14.24,2.38C13.68,3.04 13.19,4.14 13.34,5.39C14.39,5.47 15.4,4.88 15.97,4.17Z" />
                </svg>
                <div className="text-left">
                  <span className="text-[9px] text-zinc-500 font-bold block uppercase leading-none">DOWNLOAD ON THE</span>
                  <span className="text-sm font-black text-white block mt-0.5 font-montserrat">App Store</span>
                </div>
              </a>

              {/* Play Store */}
              <a 
                href="#" 
                className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-white py-3 px-5 rounded-xl transition-all shadow-lg"
              >
                {/* SVG Play Store Logo */}
                <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24">
                  <path d="M5,3H19A2,2 0 0,1 21,5V19A2,2 0 0,1 19,21H5A2,2 0 0,1 3,19V5A2,2 0 0,1 5,3M17.5,12L8,6.5V17.5L17.5,12Z" />
                </svg>
                <div className="text-left">
                  <span className="text-[9px] text-zinc-500 font-bold block uppercase leading-none">GET IT ON</span>
                  <span className="text-sm font-black text-white block mt-0.5 font-montserrat">Google Play</span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Side: High Fidelity CSS Mobile Mockup */}
          <div className="flex justify-center relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-neonGreen/10 rounded-full blur-3xl pointer-events-none" />
            
            {/* Phone Shell */}
            <div className="relative w-72 h-[560px] bg-zinc-950 border-[8px] border-zinc-800 rounded-[40px] shadow-2xl p-4 overflow-hidden flex flex-col justify-between">
              
              {/* Speaker Bar & Camera pill */}
              <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-24 h-4 bg-zinc-900 rounded-full z-20 flex items-center justify-center">
                <span className="w-2 h-2 bg-black rounded-full" />
              </div>

              {/* Inside App Content */}
              <div className="flex-1 flex flex-col pt-6 space-y-4">
                
                {/* Header */}
                <div className="flex justify-between items-center pb-2 border-b border-zinc-900">
                  <div>
                    <span className="text-[9px] text-zinc-500 block">TODAY</span>
                    <span className="text-xs font-bold text-white">Hello, Guest</span>
                  </div>
                  <div className="w-7 h-7 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-[10px] text-neonGreen font-bold">
                    A
                  </div>
                </div>

                {/* Dashboard Stats */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-zinc-900/60 border border-zinc-900 p-3 rounded-xl flex flex-col">
                    <Flame className="w-4 h-4 text-orange-500 mb-1" />
                    <span className="text-[8px] text-zinc-500 uppercase font-bold">CALORIES</span>
                    <span className="text-xs font-black text-white mt-0.5">640 / 2200</span>
                  </div>
                  <div className="bg-zinc-900/60 border border-zinc-900 p-3 rounded-xl flex flex-col">
                    <Droplet className="w-4 h-4 text-blue-500 mb-1" />
                    <span className="text-[8px] text-zinc-500 uppercase font-bold">WATER</span>
                    <span className="text-xs font-black text-white mt-0.5">1.5 / 3.5 L</span>
                  </div>
                </div>

                {/* Workout Graph mockup */}
                <div className="bg-zinc-900/60 border border-zinc-900 p-3.5 rounded-xl flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] text-zinc-200 font-bold uppercase tracking-wider">VOLUME LIFTED</span>
                    <TrendingUp className="w-3.5 h-3.5 text-neonGreen" />
                  </div>
                  
                  {/* SVG mini chart */}
                  <div className="h-24 w-full flex items-end justify-between pt-4">
                    {[35, 45, 20, 60, 50, 75, 90].map((h, i) => (
                      <div key={i} className="w-3.5 flex flex-col items-center gap-1">
                        <div 
                          className="w-full bg-gradient-to-t from-neonGreen to-[#ccff00] rounded-t-sm"
                          style={{ height: `${h}%` }}
                        />
                        <span className="text-[7px] text-zinc-500">M T W T F S S`[i]</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Trainer appointment notifier */}
                <div className="bg-zinc-900/80 border border-neonGreen/20 p-3 rounded-xl flex items-center gap-3">
                  <Dumbbell className="w-5 h-5 text-neonGreen" />
                  <div>
                    <h5 className="text-[10px] font-bold text-white leading-tight">Next Workout Session</h5>
                    <p className="text-[8px] text-zinc-400 mt-0.5">Today at 04:00 PM with Marcus</p>
                  </div>
                </div>

              </div>

              {/* Bottom bar indicator */}
              <div className="w-24 h-1.5 bg-zinc-800 rounded-full mx-auto mt-2" />

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
