import React, { useState, useEffect } from 'react';
import { Dumbbell, Menu, X, User } from 'lucide-react';

export default function Navbar({ currentPage, setCurrentPage, isLoggedIn, onLogout }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', target: 'home-hero' },
    { label: 'Programs', target: 'programs' },
    { label: 'Trainers', target: 'trainers' },
    { label: 'Pricing', target: 'pricing' },
    { label: 'Success Stories', target: 'testimonials' },
    { label: 'Blog', target: 'blog' },
    { label: 'Contact', target: 'contact' }
  ];

  const handleLinkClick = (targetId) => {
    setIsMobileMenuOpen(false);
    if (currentPage !== 'home') {
      setCurrentPage('home');
      // Delay slightly to let page render
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
      isScrolled 
        ? 'bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900 py-3' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => { setCurrentPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="bg-neonGreen p-2 rounded-lg text-black group-hover:rotate-12 transition-transform duration-300">
            <Dumbbell className="w-5 h-5" />
          </div>
          <span className="font-montserrat font-extrabold text-xl md:text-2xl tracking-tighter text-white">
            AURA<span className="text-neonGreen">.</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-6 text-sm font-semibold text-zinc-300">
            {navLinks.map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => handleLinkClick(link.target)}
                  className="hover:text-neonGreen transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Right CTA / Auth Status */}
        <div className="hidden lg:flex items-center gap-4">
          {isLoggedIn ? (
            <>
              <button
                onClick={() => setCurrentPage('dashboard')}
                className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-zinc-800 transition-all"
              >
                <User className="w-4 h-4 text-neonGreen" />
                Dashboard
              </button>
              <button
                onClick={onLogout}
                className="text-zinc-400 hover:text-white text-sm font-bold transition-all"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button 
                onClick={() => setCurrentPage('auth')}
                className="text-zinc-300 hover:text-white text-sm font-bold transition-colors"
              >
                Login
              </button>
              <button 
                onClick={() => setCurrentPage('auth')}
                className="bg-neonGreen hover:bg-[#ccff00] text-black font-bold text-sm px-5 py-2.5 rounded-lg transition-all shadow-[0_0_15px_rgba(57,255,20,0.2)] hover:shadow-[0_0_20px_rgba(57,255,20,0.4)]"
              >
                Join Now
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden text-zinc-300 hover:text-white p-2"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[60px] bg-zinc-950/95 backdrop-blur-lg z-30 border-t border-zinc-900 flex flex-col p-6 space-y-6">
          <ul className="flex flex-col gap-5 text-lg font-bold text-zinc-300">
            {navLinks.map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => handleLinkClick(link.target)}
                  className="hover:text-neonGreen transition-colors w-full text-left"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="border-t border-zinc-900 pt-6 flex flex-col gap-4">
            {isLoggedIn ? (
              <>
                <button
                  onClick={() => { setIsMobileMenuOpen(false); setCurrentPage('dashboard'); }}
                  className="flex items-center justify-center gap-2 bg-zinc-900 border border-zinc-800 text-white w-full py-3 rounded-lg text-sm font-bold"
                >
                  <User className="w-4 h-4 text-neonGreen" />
                  Dashboard
                </button>
                <button
                  onClick={() => { setIsMobileMenuOpen(false); onLogout(); }}
                  className="text-center text-zinc-400 hover:text-white w-full py-2 text-sm font-bold"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button 
                  onClick={() => { setIsMobileMenuOpen(false); setCurrentPage('auth'); }}
                  className="text-center text-zinc-300 hover:text-white w-full py-3 rounded-lg text-sm font-bold border border-zinc-800"
                >
                  Login
                </button>
                <button 
                  onClick={() => { setIsMobileMenuOpen(false); setCurrentPage('auth'); }}
                  className="bg-neonGreen hover:bg-[#ccff00] text-black w-full py-3 rounded-lg text-sm font-bold text-center"
                >
                  Join Now
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
