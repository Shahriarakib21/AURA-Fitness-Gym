import React from 'react';
import { ArrowRight, Clock, User } from 'lucide-react';

export default function Blog({ onArticleClick }) {
  const posts = [
    {
      id: 1,
      title: "Ultimate Hypertrophy: Science-Backed Muscle Growth",
      category: "Workout Routines",
      desc: "Learn the core mechanics of muscular hypertrophy, including volume management, recovery splits, and mechanical tension rules.",
      author: "Marcus Vance",
      readTime: "5 min read",
      date: "Jun 4, 2026",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: 2,
      title: "Nutrition Science: Caloric Fueling for Elite Performance",
      category: "Nutrition Guides",
      desc: "Demystifying macros. How to structure proteins, carbs, and fats to fuel intense athletic training sessions without gaining excess fat.",
      author: "Sophia Martinez",
      readTime: "7 min read",
      date: "May 28, 2026",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: 3,
      title: "Active Recovery: How to Prevent Injury and Lift Longer",
      category: "Fitness Tips",
      desc: "Overtraining is real. Check out these active mobility stretching drills, hydration habits, and sleeping patterns to keep you at 100%.",
      author: "Clara Zhao",
      readTime: "4 min read",
      date: "May 19, 2026",
      image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <section id="blog" className="py-24 bg-zinc-950/20 relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <span className="text-xs font-bold text-neonGreen uppercase tracking-widest block">LATEST ARTICLES</span>
            <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
              Fitness Knowledge Hub.
            </h2>
            <p className="text-zinc-400 text-sm max-w-md">
              Read up-to-date studies, recipes, and workout guides curated by AURA's elite coaching roster.
            </p>
          </div>
          <button 
            onClick={() => onArticleClick(posts[0])}
            className="flex items-center gap-2 border border-zinc-800 hover:border-neonGreen hover:text-neonGreen text-zinc-300 font-bold px-6 py-3.5 rounded-xl transition-all cursor-pointer text-sm self-start md:self-auto"
          >
            Visit Full Blog
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <div 
              key={post.id}
              className="group bg-zinc-900/30 border border-zinc-900 rounded-2xl overflow-hidden hover:bg-zinc-900/60 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image */}
                <div className="relative h-48 overflow-hidden border-b border-zinc-900">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-neonGreen text-black font-black text-[9px] uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                    {post.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-4 text-[10px] text-zinc-500 font-bold">
                    <span className="flex items-center gap-1"><User className="w-3.5 h-3.5 text-neonGreen" /> {post.author}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
                  </div>

                  <h3 className="text-lg font-bold text-white font-montserrat group-hover:text-neonGreen transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-zinc-400 text-xs md:text-sm leading-relaxed line-clamp-3">
                    {post.desc}
                  </p>
                </div>
              </div>

              {/* Action */}
              <div className="px-6 pb-6 pt-2">
                <button
                  onClick={() => onArticleClick(post)}
                  className="flex items-center gap-1.5 text-xs font-bold text-zinc-300 hover:text-neonGreen transition-colors group-hover:gap-2 duration-300"
                >
                  Read Full Article
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
