import React, { useState, useEffect, useRef } from 'react';
import { Bot, X, MessageSquare, Send, Award, Activity } from 'lucide-react';

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      sender: 'bot', 
      text: "Hey there! 👋 I am AURA's AI Fitness Assistant. How can I help you transform your body today?" 
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const presets = [
    { q: "💪 Build Muscle plan?", a: "To build muscle, focus on progressive overload (3-4 sets of 8-12 reps) with heavy compounds. Eat in a slight calorie surplus (+300-500 kcal) and target 1.6-2.2g of protein per kg of body weight!" },
    { q: "🏃‍♂️ Best fat loss strategy?", a: "Fat loss requires a consistent calorie deficit (-300-500 kcal). Combine heavy weight training to preserve muscle with high-intensity interval training (HIIT) and high daily activity (8K-10K steps)." },
    { q: "💧 How much water daily?", a: "Aim for 3-4 liters of water per day, especially if active. Try our Water Calculator in the fitness calculator section for a precise recommendation based on your weight!" },
    { q: "📅 How do I book a trainer?", a: "You can easily book a session by browsing our 'Trainers' section, choosing a certified coach, and clicking 'Book Session'. You can track all appointments in your Dashboard." }
  ];

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    const userMsg = { id: Date.now(), sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate response delay
    setTimeout(() => {
      let botResponse = "That's a great question! For custom fitness advice, try creating an AI workout or meal plan in your User Dashboard, or book a live session with one of our certified trainers.";
      
      // Look up preset matches
      const matchedPreset = presets.find(p => text.toLowerCase().includes(p.q.toLowerCase().slice(3, 10)));
      if (matchedPreset) {
        botResponse = matchedPreset.a;
      } else if (text.toLowerCase().includes('water')) {
        botResponse = presets[2].a;
      } else if (text.toLowerCase().includes('trainer') || text.toLowerCase().includes('book')) {
        botResponse = presets[3].a;
      } else if (text.toLowerCase().includes('muscle') || text.toLowerCase().includes('weight')) {
        botResponse = presets[0].a;
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'bot', text: botResponse }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="w-80 md:w-96 h-[450px] rounded-2xl glass-bright border border-zinc-800 shadow-2xl flex flex-col overflow-hidden mb-4 animate-float">
          {/* Header */}
          <div className="bg-gradient-to-r from-zinc-900 to-black p-4 border-b border-zinc-800 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="relative">
                <Bot className="w-6 h-6 text-neonGreen" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-zinc-950 animate-pulse" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white leading-tight">AURA AI Assistant</h4>
                <p className="text-[10px] text-zinc-400">Online & Ready to Guide</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((m) => (
              <div 
                key={m.id}
                className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[80%] rounded-xl p-3 text-xs md:text-sm leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-neonGreen text-black font-semibold rounded-br-none'
                      : 'bg-zinc-900 text-zinc-200 border border-zinc-800 rounded-bl-none'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-zinc-900 text-zinc-400 border border-zinc-800 rounded-xl rounded-bl-none p-3 text-xs flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick presets */}
          <div className="px-4 pb-2 flex gap-1.5 overflow-x-auto scrollbar-none whitespace-nowrap">
            {presets.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(p.q)}
                className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-[10px] text-zinc-300 font-medium py-1 px-2.5 rounded-full transition-colors"
              >
                {p.q.split(' ')[0]} {p.q.slice(p.q.indexOf(' ') + 1)}
              </button>
            ))}
          </div>

          {/* Footer Input */}
          <div className="p-3 bg-zinc-950 border-t border-zinc-800 flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputText)}
              placeholder="Ask about workouts, macros, plans..."
              className="flex-1 bg-zinc-900 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-neonGreen"
            />
            <button
              onClick={() => handleSendMessage(inputText)}
              className="bg-neonGreen hover:bg-[#ccff00] text-black p-2 rounded-lg transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-neonGreen text-black p-4 rounded-full shadow-[0_0_20px_rgba(57,255,20,0.4)] hover:shadow-[0_0_30px_rgba(57,255,20,0.6)] transform hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>
    </div>
  );
}
