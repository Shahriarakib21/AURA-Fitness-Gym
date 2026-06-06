import React from 'react';
import { Star, Calendar } from 'lucide-react';

const InstagramIcon = () => (
  <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
  </svg>
);

const LinkedinIcon = () => (
  <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

export const trainersData = [
  {
    id: 1,
    name: "Marcus Vance",
    specialty: "Strength & CrossFit Coach",
    experience: "9 Years Experience",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=400",
    bio: "Former competitive weightlifter specializing in Olympic lifting, athletic performance, and CrossFit conditioning. Helped over 300 athletes reach peak competitive form.",
    instagram: "#",
    twitter: "#",
    linkedin: "#"
  },
  {
    id: 2,
    name: "Sophia Martinez",
    specialty: "HIIT & Fat Loss Specialist",
    experience: "6 Years Experience",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=400",
    bio: "A certified sports nutritionist and HIIT expert dedicated to sculpting lean, functional bodies. Creates high-energy routines with custom diet coordination.",
    instagram: "#",
    twitter: "#",
    linkedin: "#"
  },
  {
    id: 3,
    name: "Alex Rivers",
    specialty: "Body Recomposition Expert",
    experience: "8 Years Experience",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400",
    bio: "Alex focuses on muscle hypertrophy, body recomposition, and structural alignment. Known for scientific coaching methodologies that achieve sustainable results.",
    instagram: "#",
    twitter: "#",
    linkedin: "#"
  },
  {
    id: 4,
    name: "Clara Zhao",
    specialty: "Yoga & Mobility Teacher",
    experience: "5 Years Experience",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400",
    bio: "Passionate Vinyasa and mobility instructor combining flexibility techniques with core strengthening. Guides clients to reduce stiffness, anxiety, and master balance.",
    instagram: "#",
    twitter: "#",
    linkedin: "#"
  }
];

export default function Trainers({ onBookTrainer, onViewProfile }) {
  return (
    <section id="trainers" className="py-24 bg-zinc-950/20 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-neonGreen uppercase tracking-widest block">MEET THE EXPERTS</span>
          <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
            Elite Coaches. Real Results.
          </h2>
          <p className="text-zinc-400 text-sm">
            Work 1-on-1 with certified experts who design optimized paths specifically for your schedule, genetics, and goals.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainersData.map((trainer) => (
            <div 
              key={trainer.id}
              className="group relative bg-zinc-900/40 border border-zinc-900 rounded-2xl p-6 hover:bg-zinc-900/80 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image Container with Glow Hover */}
                <div className="relative w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-2 border-zinc-800 group-hover:border-neonGreen transition-colors duration-300">
                  <img 
                    src={trainer.image} 
                    alt={trainer.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                </div>

                {/* Info */}
                <div className="text-center space-y-2">
                  <h3 className="text-lg font-bold text-white font-montserrat">{trainer.name}</h3>
                  <span className="text-xs font-semibold text-neonGreen bg-neonGreen/10 px-2.5 py-1 rounded-full inline-block">
                    {trainer.specialty}
                  </span>
                  
                  {/* Rating & Exp */}
                  <div className="flex items-center justify-center gap-1.5 text-xs text-zinc-400 pt-2">
                    <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                    <span className="font-bold text-zinc-200">{trainer.rating.toFixed(1)}</span>
                    <span className="text-zinc-600">•</span>
                    <span>{trainer.experience}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons & Social Links */}
              <div className="mt-6 pt-6 border-t border-zinc-900 space-y-4">
                <div className="flex justify-center gap-4 text-zinc-400">
                  <a href={trainer.instagram} className="hover:text-neonGreen transition-colors"><InstagramIcon /></a>
                  <a href={trainer.twitter} className="hover:text-neonGreen transition-colors"><TwitterIcon /></a>
                  <a href={trainer.linkedin} className="hover:text-neonGreen transition-colors"><LinkedinIcon /></a>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => onBookTrainer(trainer)}
                    className="w-full flex items-center justify-center gap-1.5 bg-neonGreen hover:bg-[#ccff00] text-black font-bold text-xs py-2.5 rounded-lg transition-all shadow-[0_0_10px_rgba(57,255,20,0.15)] hover:shadow-[0_0_15px_rgba(57,255,20,0.3)] cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    Book Session
                  </button>

                  <button
                    onClick={() => onViewProfile(trainer)}
                    className="w-full text-center text-zinc-400 hover:text-white text-xs font-bold py-2 hover:bg-zinc-800/40 rounded-lg transition-all"
                  >
                    View Bio & Stats
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
