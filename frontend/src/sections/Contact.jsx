import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const InstagramIcon = () => (
  <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const TwitterIcon = () => (
  <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
  </svg>
);

const FacebookIcon = () => (
  <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 2000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left: Contact Info & Form */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-neonGreen uppercase tracking-widest block">GET IN TOUCH</span>
              <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
                Connect With Us.
              </h2>
              <p className="text-zinc-400 text-sm">
                Have questions regarding memberships, training schedules, or nutritional counseling? Reach out and we'll reply within 12 hours.
              </p>
            </div>

            {/* Info details */}
            <div className="space-y-4 pt-4 border-t border-zinc-900">
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-neonGreen shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-zinc-500 font-bold block uppercase">LOCATION</span>
                  <span className="text-sm text-zinc-200">120 Fitness Plaza, Suite 400, Austin, TX</span>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-neonGreen shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-zinc-500 font-bold block uppercase">EMAIL</span>
                  <span className="text-sm text-zinc-200">hello@aurafitness.com</span>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-neonGreen shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-zinc-500 font-bold block uppercase">PHONE</span>
                  <span className="text-sm text-zinc-200">+1 (512) 555-0199</span>
                </div>
              </div>
            </div>

            {/* Social icons */}
            <div className="flex gap-3 pt-2">
              {[InstagramIcon, TwitterIcon, FacebookIcon].map((Icon, idx) => (
                <a 
                  key={idx} 
                  href="#" 
                  className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-neonGreen hover:text-neonGreen text-zinc-400 transition-colors flex items-center justify-center"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Contact Form + Maps Mockup */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Form */}
            <div className="md:col-span-7 glass border border-zinc-900 rounded-3xl p-6 md:p-8 space-y-6">
              {submitted ? (
                <div className="text-center py-12 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-neonGreen/10 border border-neonGreen/20 text-neonGreen mx-auto flex items-center justify-center">
                    <Send className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold text-white">Message Dispatched!</h4>
                  <p className="text-zinc-500 text-xs">We will get back to you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-lg font-bold text-white font-montserrat">Send Message</h3>
                  
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Name</label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Alex Mercer"
                      className="w-full bg-zinc-950 border border-zinc-900 focus:border-neonGreen rounded-lg p-3 text-xs text-white focus:outline-none"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Email Address</label>
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="alex@example.com"
                      className="w-full bg-zinc-950 border border-zinc-900 focus:border-neonGreen rounded-lg p-3 text-xs text-white focus:outline-none"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Message</label>
                    <textarea 
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="Describe your query..." 
                      rows="4" 
                      className="w-full bg-zinc-950 border border-zinc-900 focus:border-neonGreen rounded-lg p-3 text-xs text-white focus:outline-none"
                      required
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-neonGreen hover:bg-[#ccff00] text-black font-black py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2 text-xs"
                  >
                    <span>Dispatch Message</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>

            {/* Maps Mockup */}
            <div className="md:col-span-5 h-[340px] md:h-full rounded-3xl border border-zinc-900 bg-zinc-950 overflow-hidden relative flex flex-col justify-end p-4 shadow-xl">
              
              {/* Map grid lines simulation */}
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                {/* SVG mock map drawing */}
                <svg className="w-full h-full stroke-zinc-800 fill-none" strokeWidth="1">
                  <path d="M0,50 L300,50 M0,150 L300,150 M0,250 L300,250" />
                  <path d="M50,0 L50,400 M150,0 L150,400 M250,0 L250,400" />
                  <path d="M-20,100 C100,80 120,200 320,180" stroke="#00E5FF" strokeWidth="1.5" />
                  <path d="M50,320 C100,220 220,100 250,0" stroke="#39FF14" strokeWidth="1.5" />
                </svg>
              </div>

              {/* Pin indicator */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center animate-float">
                <span className="w-5 h-5 bg-neonGreen/30 border border-neonGreen rounded-full absolute -top-1.5 animate-ping" />
                <MapPin className="w-8 h-8 text-neonGreen fill-black relative z-10" />
              </div>

              {/* Float address card */}
              <div className="relative z-10 bg-zinc-900 border border-zinc-800 p-3 rounded-xl shadow-2xl text-[10px]">
                <h5 className="font-bold text-white">AURA Head Office</h5>
                <p className="text-zinc-500 mt-0.5">Austin Gym Center</p>
                <a href="#" className="text-neonGreen font-semibold mt-1.5 inline-block">Directions</a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
