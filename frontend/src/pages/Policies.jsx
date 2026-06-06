import React, { useState } from 'react';
import { Shield, Lock, FileText, HelpCircle, ChevronDown, ChevronUp, ArrowLeft } from 'lucide-react';

export default function Policies({ onBackToHome }) {
  const [activeTab, setActiveTab] = useState('faq');
  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      q: "Can I cancel my membership at any time?",
      a: "Yes! All memberships are billed on a month-to-month basis with absolutely zero long-term contract lock-ins. You can cancel or pause your membership directly through your User Dashboard or by emailing support."
    },
    {
      q: "Do you offer customized nutrition meal guidance?",
      a: "Absolutely. Both our Pro and Elite membership tiers feature full integration with our AI Meal Planner dashboard. Our Elite tier additionally connects you with a certified nutritional counselor for weekly coaching calls."
    },
    {
      q: "Is there a parking space available at the gymnasium?",
      a: "Yes. All active members receive free parking validation for up to 3 hours per day in our secure underground parking facility located directly beneath the main plaza center."
    },
    {
      q: "Can I temporarily freeze my active membership?",
      a: "Yes. Members can freeze their accounts for a minimum of 1 month and a maximum of 2 months per calendar year. Pauses can be requested via email or directly in the membership portal."
    }
  ];

  const handleToggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <div className="min-h-screen bg-zinc-950 pt-24 pb-16 px-4 md:px-8 relative grid-bg">
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-neonGreen/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        
        {/* Back and Title */}
        <div className="space-y-2">
          <button 
            onClick={onBackToHome}
            className="text-zinc-400 hover:text-white font-bold text-xs flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Landing Page
          </button>
          <h1 className="text-3xl font-black text-white font-montserrat">
            Legal & Support Center
          </h1>
          <p className="text-zinc-500 text-xs">Review gym procedures, privacy protocols, and help center topics.</p>
        </div>

        {/* Tab Controls */}
        <div className="flex bg-zinc-900/40 border border-zinc-900 rounded-2xl p-1 max-w-md">
          <button
            onClick={() => setActiveTab('faq')}
            className={`flex-1 py-3 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
              activeTab === 'faq' ? 'bg-neonGreen text-black font-black' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <HelpCircle className="w-4 h-4" /> FAQ
          </button>
          <button
            onClick={() => setActiveTab('privacy')}
            className={`flex-1 py-3 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
              activeTab === 'privacy' ? 'bg-neonGreen text-black font-black' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Lock className="w-4 h-4" /> Privacy Policy
          </button>
          <button
            onClick={() => setActiveTab('terms')}
            className={`flex-1 py-3 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
              activeTab === 'terms' ? 'bg-neonGreen text-black font-black' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4" /> Terms of Service
          </button>
        </div>

        {/* Main box */}
        <div className="glass p-6 md:p-10 rounded-3xl border border-zinc-900 shadow-2xl">
          
          {/* FAQ Tab */}
          {activeTab === 'faq' && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white mb-6">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {faqs.map((faq, idx) => (
                  <div 
                    key={idx} 
                    className="bg-zinc-900/30 border border-zinc-900 rounded-2xl p-4 md:p-5 transition-colors"
                  >
                    <button 
                      onClick={() => handleToggleFaq(idx)}
                      className="w-full flex items-center justify-between text-left text-xs md:text-sm font-bold text-white"
                    >
                      <span>{faq.q}</span>
                      {openFaq === idx ? <ChevronUp className="w-4 h-4 text-neonGreen" /> : <ChevronDown className="w-4 h-4 text-zinc-500" />}
                    </button>
                    {openFaq === idx && (
                      <p className="text-zinc-400 text-xs md:text-sm leading-relaxed mt-4 pt-4 border-t border-zinc-900">
                        {faq.a}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Privacy Policy */}
          {activeTab === 'privacy' && (
            <div className="space-y-6 text-zinc-300 text-xs md:text-sm leading-relaxed">
              <h2 className="text-xl font-bold text-white mb-4">Privacy Policy</h2>
              <p className="text-zinc-400">Last updated: June 6, 2026</p>
              
              <div className="space-y-4">
                <h3 className="font-bold text-white text-base">1. Information We Collect</h3>
                <p>
                  We collect personal indicators such as your name, email address, physical metrics (weight, height logged in calculations), and activity statistics to customize workouts and nutritional reports.
                </p>
                
                <h3 className="font-bold text-white text-base">2. How We Use Data</h3>
                <p>
                  Your physical logs and macro planners are strictly utilized within the client app to run statistical trends and charts. We never share, sell, or disclose your biological data to third-party databases.
                </p>

                <h3 className="font-bold text-white text-base">3. Cookie Policy</h3>
                <p>
                  We utilize session cookie structures and HTML5 localStorage parameters to keep you signed into your Dashboard and persist your selected personal trainer session bookings.
                </p>
              </div>
            </div>
          )}

          {/* Terms & Conditions */}
          {activeTab === 'terms' && (
            <div className="space-y-6 text-zinc-300 text-xs md:text-sm leading-relaxed">
              <h2 className="text-xl font-bold text-white mb-4">Terms & Conditions</h2>
              <p className="text-zinc-400">Last updated: June 6, 2026</p>
              
              <div className="space-y-4">
                <h3 className="font-bold text-white text-base">1. User Account Registration</h3>
                <p>
                  By creating an account, you guarantee that all physical statistics entered in the calculators represent current metrics for safer load calculation limits.
                </p>
                
                <h3 className="font-bold text-white text-base">2. Physical Fitness Disclaimer</h3>
                <p>
                  Workouts suggested by the AI planner or certified coaches represent guidelines. Check with a medical professional before starting intense cardio or heavy lifting routines to prevent injuries.
                </p>

                <h3 className="font-bold text-white text-base">3. Booking Policy</h3>
                <p>
                  Cancellations of personal coach bookings must be submitted at least 12 hours before the session time to allow other members to reserve the time slot.
                </p>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
