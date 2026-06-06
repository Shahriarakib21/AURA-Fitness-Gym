import React, { useState } from 'react';
import { Dumbbell, ArrowRight, Check } from 'lucide-react';

export default function Footer({ setCurrentPage }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubsubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubsubscribed(true);
    setTimeout(() => {
      setSubsubscribed(false);
      setEmail('');
    }, 2500);
  };

  const menuLinks = [
    { label: "Programs", target: "programs" },
    { label: "Trainers", target: "trainers" },
    { label: "Pricing", target: "pricing" },
    { label: "Testimonials", target: "testimonials" }
  ];

  const policyLinks = [
    { label: "FAQ", page: "policies" },
    { label: "Privacy Policy", page: "policies" },
    { label: "Terms & Conditions", page: "policies" }
  ];

  const handleLinkClick = (targetId) => {
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-900">
          
          {/* Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="bg-neonGreen p-2 rounded-lg text-black">
                <Dumbbell className="w-5 h-5" />
              </div>
              <span className="font-montserrat font-extrabold text-xl tracking-tighter text-white">
                AURA<span className="text-neonGreen">.</span>
              </span>
            </div>
            <p className="text-zinc-500 text-xs md:text-sm leading-relaxed max-w-sm">
              State-of-the-art coaching platform designed to merge biomechanical movement tracking with certified guidance. Transform your metrics today.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Explore</h4>
            <ul className="space-y-2 text-xs md:text-sm font-semibold text-zinc-500">
              {menuLinks.map((l) => (
                <li key={l.label}>
                  <button 
                    onClick={() => handleLinkClick(l.target)} 
                    className="hover:text-neonGreen transition-colors cursor-pointer"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Policy Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Company</h4>
            <ul className="space-y-2 text-xs md:text-sm font-semibold text-zinc-500">
              {policyLinks.map((l) => (
                <li key={l.label}>
                  <button 
                    onClick={() => setCurrentPage(l.page)} 
                    className="hover:text-neonGreen transition-colors cursor-pointer text-left"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter subscription */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Newsletter</h4>
            <p className="text-zinc-500 text-xs leading-relaxed">
              Subscribe to receive weekly training updates, nutrition studies, and meal plans.
            </p>

            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
                className="bg-zinc-900 border border-zinc-850 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-neonGreen flex-1"
                required
              />
              <button 
                type="submit"
                className="bg-neonGreen hover:bg-[#ccff00] text-black p-2.5 rounded-lg transition-colors flex items-center justify-center shrink-0"
              >
                {subscribed ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
            {subscribed && <p className="text-[10px] text-neonGreen font-semibold">Subscribed successfully!</p>}
          </div>

        </div>

        {/* Bottom footer bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 text-[11px] text-zinc-600 gap-4">
          <span>&copy; {new Date().getFullYear()} AURA Fitness & Gym Inc. All Rights Reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-zinc-400 transition-colors">Security</a>
            <a href="#" className="hover:text-zinc-400 transition-colors">Sitemap</a>
            <a href="#" className="hover:text-zinc-400 transition-colors">GDPR compliance</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
