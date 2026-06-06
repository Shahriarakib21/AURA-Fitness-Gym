import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function Gallery() {
  const [filter, setFilter] = useState('all');

  const items = [
    { id: 1, category: "equipment", title: "Heavy Weight Racks", image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=600" },
    { id: 2, category: "workouts", title: "Olympic Deadlifts", image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600" },
    { id: 3, category: "yoga", title: "Zen Mobility Deck", image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600" },
    { id: 4, category: "workouts", title: "High-Energy HIIT", image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=600" },
    { id: 5, category: "equipment", title: "Cardio Machines", image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=600" },
    { id: 6, category: "yoga", title: "Pilates Coordination", image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600" }
  ];

  const filteredItems = filter === 'all' ? items : items.filter(item => item.category === filter);

  return (
    <section id="gallery" className="py-24 bg-zinc-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <span className="text-xs font-bold text-neonGreen uppercase tracking-widest block font-inter">THE SANCTUARY</span>
          <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
            Our Gymnasium.
          </h2>
          <p className="text-zinc-400 text-sm">
            Browse our state-of-the-art facility featuring premium biomechanical machinery, high-tier recovery zones, and quiet mobility rooms.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {['all', 'equipment', 'workouts', 'yoga'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all border cursor-pointer ${
                filter === cat
                  ? 'bg-neonGreen text-black border-neonGreen font-black shadow-[0_0_15px_rgba(57,255,20,0.2)]'
                  : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-Style Grid */}
        <div className="masonry-grid">
          {filteredItems.map((item) => (
            <div 
              key={item.id}
              className="group relative overflow-hidden rounded-2xl border border-zinc-900 h-64 bg-zinc-900 shadow-xl"
            >
              {/* Image */}
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-1 transition-all duration-700"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />

              {/* Text detail */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                <div>
                  <span className="text-[9px] font-bold text-neonGreen uppercase tracking-widest block mb-1">
                    {item.category}
                  </span>
                  <h4 className="text-base font-bold text-white font-montserrat">{item.title}</h4>
                </div>
                <div className="w-8 h-8 rounded-full bg-neonGreen/10 border border-neonGreen/20 flex items-center justify-center text-neonGreen">
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
