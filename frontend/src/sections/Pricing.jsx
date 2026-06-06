import React from 'react';
import { Check, ShieldAlert, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Pricing({ onSelectPlan }) {
  const plans = [
    {
      name: "Basic",
      price: "29",
      desc: "Perfect for individuals starting their fitness routine.",
      features: [
        "Access to all basic gym equipment",
        "Locker room and shower access",
        "Free orientation session with trainer",
        "2 Group fitness classes per month",
        "AURA mobile app basics access"
      ],
      popular: false,
      btnText: "Choose Basic Plan",
      accent: "border-zinc-800 bg-zinc-900/30"
    },
    {
      name: "Pro",
      price: "49",
      desc: "Our most popular tier. Full digital and gym immersion.",
      features: [
        "Unlimited gym & machinery access",
        "All Basic features included",
        "1-on-1 monthly goal strategy call",
        "Unlimited Group & HIIT classes",
        "AI Workout & Meal Planner Dashboard",
        "Monthly progress body composition scan"
      ],
      popular: true,
      btnText: "Join Pro Plan",
      accent: "border-neonGreen bg-zinc-900/80 shadow-[0_0_30px_rgba(57,255,20,0.15)] relative scale-105 z-10"
    },
    {
      name: "Elite",
      price: "89",
      desc: "Fully customized experience with personal coaching.",
      features: [
        "Unlimited gym & recovery zone access",
        "All Pro features included",
        "4 Personal training sessions per month",
        "Weekly custom adjustments by AI & Coach",
        "Full nutrition, supplement & meal guides",
        "VIP locker access and free towels",
        "Priority support & class booking"
      ],
      popular: false,
      btnText: "Go Elite",
      accent: "border-zinc-800 bg-zinc-900/30"
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-zinc-950/40 relative">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-neonGreen/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-neonGreen uppercase tracking-widest block">PRICING PLANS</span>
          <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
            Tailored Membership Plans.
          </h2>
          <p className="text-zinc-400 text-sm">
            Choose a tier that matches your dedication level. All memberships feature transparent pricing with zero sign-up fees or contract lock-ins.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6 items-stretch max-w-6xl mx-auto pt-6">
          {plans.map((plan, idx) => (
            <div 
              key={idx}
              className={`rounded-2xl border p-8 flex flex-col justify-between transition-all duration-300 ${plan.accent} ${
                plan.popular ? 'glow-hover-green' : 'hover:border-zinc-700'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-neonGreen text-black font-black text-[10px] uppercase tracking-widest px-4 py-1 rounded-full shadow-lg flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Most Popular
                </span>
              )}

              <div className="space-y-6">
                {/* Header */}
                <div>
                  <h3 className="text-xl font-bold text-white font-montserrat">{plan.name}</h3>
                  <p className="text-zinc-400 text-xs mt-2">{plan.desc}</p>
                </div>

                {/* Price */}
                <div className="flex items-baseline text-white">
                  <span className="text-2xl font-bold font-montserrat">$</span>
                  <span className="text-5xl font-black font-montserrat tracking-tight">{plan.price}</span>
                  <span className="text-zinc-500 text-xs ml-2">/ month</span>
                </div>

                {/* Divider */}
                <div className="border-t border-zinc-900" />

                {/* Features */}
                <ul className="space-y-4 text-xs md:text-sm">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex gap-3 items-start text-zinc-300">
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${plan.popular ? 'text-neonGreen' : 'text-zinc-500'}`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <div className="mt-8 pt-6 border-t border-zinc-900">
                <button
                  onClick={() => onSelectPlan(plan.name)}
                  className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm transition-all duration-300 cursor-pointer ${
                    plan.popular
                      ? 'bg-neonGreen hover:bg-[#ccff00] text-black shadow-[0_0_15px_rgba(57,255,20,0.3)] hover:shadow-[0_0_25px_rgba(57,255,20,0.5)] transform hover:-translate-y-0.5'
                      : 'bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-white hover:bg-zinc-800'
                  }`}
                >
                  {plan.btnText}
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
