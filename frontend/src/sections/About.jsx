import React from 'react';
import { Award, ShieldCheck, Heart, Users, CheckCircle2 } from 'lucide-react';

export default function About() {
  const highlights = [
    { title: "Certified Personal Trainers", desc: "Expert coaches with international certifications tailored to your specific goals." },
    { title: "AI Workout Plans", desc: "Smart algorithms that design routines dynamically, adapting to your weekly progress." },
    { title: "Personalized Nutrition Tracking", desc: "Log calories, track protein goals, and follow chef-approved meal plans." },
    { title: "Global Community Support", desc: "Access members-only chat, group classes, challenges, and support networks." }
  ];

  return (
    <section id="about" className="py-24 bg-zinc-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Modern Graphic Layout */}
          <div className="relative group">
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-neonGreen/10 to-electricBlue/10 rounded-3xl blur-2xl group-hover:scale-105 transition-transform duration-500" />
            
            {/* Image Stack Grid */}
            <div className="relative grid grid-cols-12 gap-4">
              <div className="col-span-8 overflow-hidden rounded-2xl border border-zinc-800 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=800" 
                  alt="Training environment" 
                  className="w-full h-[350px] object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="col-span-4 flex flex-col gap-4">
                <div className="overflow-hidden rounded-2xl border border-zinc-800 flex-1 shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400" 
                    alt="Lifting weights" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="glass p-5 rounded-2xl border border-zinc-800 text-center flex flex-col justify-center items-center">
                  <span className="text-3xl font-extrabold text-neonGreen font-montserrat">10+</span>
                  <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider mt-1">Years Expert Service</span>
                </div>
              </div>
            </div>

            {/* Float Floating Dashboard card */}
            <div className="absolute -bottom-6 -left-6 md:-left-10 glass border border-zinc-800 p-4 rounded-xl shadow-2xl flex items-center gap-3 animate-float max-w-xs">
              <div className="p-2.5 bg-neonGreen/10 text-neonGreen rounded-lg">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-white uppercase tracking-wider">Premium Experience</h5>
                <p className="text-[10px] text-zinc-400 mt-0.5">Top tier machinery & expert program designs.</p>
              </div>
            </div>
          </div>

          {/* Right Side: Philosophy Content */}
          <div className="space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-neonGreen uppercase tracking-widest block">WHO WE ARE</span>
              <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
                Empowering Lives Through<br />
                <span className="bg-gradient-to-r from-white to-zinc-500 bg-clip-text text-transparent">
                  Elite Movement & Science.
                </span>
              </h2>
              <p className="text-zinc-400 text-sm md:text-base leading-relaxed pt-2">
                At AURA, we believe fitness is not a destination, but a lifetime journey. By merging cutting-edge tracking analytics, certified personal coaches, and state-of-the-art gym environments, we build a platform where anybody can redefine their limits.
              </p>
            </div>

            {/* Checklist */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-zinc-900">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  <CheckCircle2 className="w-5 h-5 text-neonGreen shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-zinc-100">{item.title}</h4>
                    <p className="text-xs text-zinc-500 mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
