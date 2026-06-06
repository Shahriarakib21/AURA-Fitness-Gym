import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, Calendar, Apple, Dumbbell, Award, Flame, 
  Droplet, Clock, Plus, Trash2, CheckCircle2, User, HelpCircle 
} from 'lucide-react';
import { authApi, bookingApi } from '../utils/api';

export default function Dashboard({ user: initialUser, onLogout, navigateTo }) {
  const [activeTab, setActiveTab] = useState('analytics');
  const [bookings, setBookings] = useState([]);
  const [user, setUser] = useState(initialUser);
  const [waterLogged, setWaterLogged] = useState(initialUser?.waterLogged || 0);
  const [caloriesLogged, setCaloriesLogged] = useState(initialUser?.caloriesLogged || 0);

  // Load bookings from API
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await bookingApi.getBookings();
        setBookings(res.bookings);
      } catch (error) {
        console.error('Error fetching bookings', error);
      }
    };
    fetchBookings();
  }, []);

  const handleCancelBooking = async (id) => {
    try {
      await bookingApi.deleteBooking(id);
      setBookings(prev => prev.filter(b => b._id !== id));
    } catch (error) {
      console.error('Error cancelling booking', error);
    }
  };

  const handleLogWater = async () => {
    const newAmt = parseFloat((waterLogged + 0.25).toFixed(2));
    try {
      const res = await authApi.updateMe({ waterLogged: newAmt });
      setWaterLogged(res.user.waterLogged);
      setUser(res.user);
    } catch (error) {
      console.error('Error logging water', error);
    }
  };

  const handleLogCalories = async () => {
    const newCals = caloriesLogged + 250;
    try {
      const res = await authApi.updateMe({ caloriesLogged: newCals });
      setCaloriesLogged(res.user.caloriesLogged);
      setUser(res.user);
    } catch (error) {
      console.error('Error logging calories', error);
    }
  };

  // Mock weight logs for SVG Chart
  // Points represent x: 50, 150, 250, 350, 450; y: 76, 75.2, 74.5, 73.8, 73.0 (mapped to pixels)
  const weightPoints = "50,120 150,100 250,85 350,60 450,45";
  const weightPath = "M 50 120 L 150 100 L 250 85 L 350 60 L 450 45";
  const weightArea = "M 50 120 L 150 100 L 250 85 L 350 60 L 450 45 L 450 200 L 50 200 Z";

  return (
    <div className="min-h-screen bg-zinc-950 pt-24 pb-16 px-4 md:px-8 relative grid-bg">
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-neonGreen/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Outer wrapper */}
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-zinc-900/40 border border-zinc-900 rounded-3xl p-6 glass">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-neonGreen/10 border border-neonGreen/20 flex items-center justify-center text-neonGreen text-xl font-bold">
              {user?.name?.charAt(0) || 'A'}
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-black text-white font-montserrat">
                Welcome back, {user?.name || 'Athlete'}!
              </h2>
              <p className="text-zinc-500 text-xs mt-0.5">
                Your current workout streak is <span className="text-neonGreen font-semibold">5 Days Active</span> 🔥
              </p>
            </div>
          </div>

          {/* Quick Buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => navigateTo('workout-schedule')}
              className="bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 text-white font-bold text-xs px-4 py-2.5 rounded-lg transition-all flex items-center gap-1.5"
            >
              <Calendar className="w-4 h-4 text-neonGreen" /> Workout Schedule
            </button>
            
            <button
              onClick={() => navigateTo('meal-planner')}
              className="bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 text-white font-bold text-xs px-4 py-2.5 rounded-lg transition-all flex items-center gap-1.5"
            >
              <Apple className="w-4 h-4 text-electricBlue" /> Meal Planner
            </button>

            <button
              onClick={onLogout}
              className="text-zinc-500 hover:text-white font-bold text-xs py-2 px-2 transition-all"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Dashboard Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Stats Cards & Charts (Col-span 8) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Quick Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              
              {/* Calories logged card */}
              <div className="bg-zinc-900/40 border border-zinc-900 rounded-2xl p-5 flex flex-col justify-between h-32 hover:border-zinc-800 transition-all">
                <div className="flex justify-between items-center text-zinc-500">
                  <span className="text-[10px] font-bold uppercase tracking-wider">Calories</span>
                  <Flame className="w-4 h-4 text-orange-500" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mt-1">{caloriesLogged} kcal</h4>
                  <button 
                    onClick={handleLogCalories}
                    className="text-[10px] text-neonGreen font-bold flex items-center gap-1 mt-2 hover:underline"
                  >
                    <Plus className="w-3 h-3" /> Log snack (+250 kcal)
                  </button>
                </div>
              </div>

              {/* Water logged card */}
              <div className="bg-zinc-900/40 border border-zinc-900 rounded-2xl p-5 flex flex-col justify-between h-32 hover:border-zinc-800 transition-all">
                <div className="flex justify-between items-center text-zinc-500">
                  <span className="text-[10px] font-bold uppercase tracking-wider">Hydration</span>
                  <Droplet className="w-4 h-4 text-blue-500" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mt-1">{waterLogged} L / 3.5 L</h4>
                  <button 
                    onClick={handleLogWater}
                    className="text-[10px] text-neonGreen font-bold flex items-center gap-1 mt-2 hover:underline"
                  >
                    <Plus className="w-3 h-3" /> Add Glass (+250ml)
                  </button>
                </div>
              </div>

              {/* Heart rate */}
              <div className="bg-zinc-900/40 border border-zinc-900 rounded-2xl p-5 flex flex-col justify-between h-32 hover:border-zinc-800 transition-all">
                <div className="flex justify-between items-center text-zinc-500">
                  <span className="text-[10px] font-bold uppercase tracking-wider">Workout Time</span>
                  <Clock className="w-4 h-4 text-neonGreen" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mt-1">180 Mins</h4>
                  <span className="text-[9px] text-zinc-500 block mt-2">Active time this week</span>
                </div>
              </div>

              {/* Workout Streak */}
              <div className="bg-zinc-900/40 border border-zinc-900 rounded-2xl p-5 flex flex-col justify-between h-32 hover:border-zinc-800 transition-all">
                <div className="flex justify-between items-center text-zinc-500">
                  <span className="text-[10px] font-bold uppercase tracking-wider">Avg Pulse</span>
                  <TrendingUp className="w-4 h-4 text-electricBlue" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white mt-1">72 bpm</h4>
                  <span className="text-[9px] text-zinc-500 block mt-2">Healthy resting heart-rate</span>
                </div>
              </div>

            </div>

            {/* Custom SVG Weight Tracker Chart */}
            <div className="bg-zinc-900/40 border border-zinc-900 rounded-3xl p-6 glass">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <TrendingUp className="w-4.5 h-4.5 text-neonGreen" /> Weight Tracking Analytics
                  </h3>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Four-week target weight progression</p>
                </div>
                <span className="text-xs font-bold text-neonGreen bg-neonGreen/10 px-2.5 py-1 rounded-full">
                  Target: 70kg
                </span>
              </div>

              {/* Chart Plot */}
              <div className="relative h-64 w-full">
                <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#39FF14" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#39FF14" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal grid lines */}
                  <line x1="0" y1="50" x2="500" y2="50" stroke="#1f1f23" strokeWidth="1" />
                  <line x1="0" y1="100" x2="500" y2="100" stroke="#1f1f23" strokeWidth="1" />
                  <line x1="0" y1="150" x2="500" y2="150" stroke="#1f1f23" strokeWidth="1" />

                  {/* Area fill */}
                  <path d={weightArea} fill="url(#chart-grad)" />

                  {/* Line stroke */}
                  <path d={weightPath} fill="none" stroke="#39FF14" strokeWidth="3.5" />

                  {/* Points */}
                  <circle cx="50" cy="120" r="4.5" fill="#09090b" stroke="#39FF14" strokeWidth="2.5" />
                  <circle cx="150" cy="100" r="4.5" fill="#09090b" stroke="#39FF14" strokeWidth="2.5" />
                  <circle cx="250" cy="85" r="4.5" fill="#09090b" stroke="#39FF14" strokeWidth="2.5" />
                  <circle cx="350" cy="60" r="4.5" fill="#09090b" stroke="#39FF14" strokeWidth="2.5" />
                  <circle cx="450" cy="45" r="4.5" fill="#09090b" stroke="#39FF14" strokeWidth="2.5" />
                </svg>

                {/* X Axis Labels */}
                <div className="flex justify-between text-[10px] text-zinc-500 font-bold pt-3 px-2">
                  <span>Week 1 (76kg)</span>
                  <span>Week 2 (75.2kg)</span>
                  <span>Week 3 (74.5kg)</span>
                  <span>Week 4 (73.8kg)</span>
                  <span>Today (73kg)</span>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT: Bookings list (Col-span 4) */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Active Bookings Card */}
            <div className="bg-zinc-900/40 border border-zinc-900 rounded-3xl p-6 glass flex flex-col justify-between min-h-[350px]">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2 mb-4 border-b border-zinc-900 pb-3">
                  <Calendar className="w-4.5 h-4.5 text-neonGreen" /> Scheduled Sessions
                </h3>
                
                {bookings.length > 0 ? (
                  <ul className="space-y-3.5 max-h-64 overflow-y-auto pr-1">
                    {bookings.map((b) => (
                      <li 
                        key={b._id}
                        className="bg-zinc-950/80 border border-zinc-850 p-3 rounded-xl flex items-center justify-between text-xs group"
                      >
                        <div className="space-y-1">
                          <h5 className="font-bold text-white">{b.trainer?.name || 'Instructor'}</h5>
                          <div className="flex gap-2 text-[10px] text-zinc-500">
                            <span>{b.date}</span>
                            <span>•</span>
                            <span>{b.time}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => handleCancelBooking(b._id)}
                          className="p-1.5 rounded bg-zinc-900 text-zinc-500 hover:text-red-400 border border-zinc-850 hover:border-red-950 transition-colors"
                          title="Cancel Session"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="text-center py-12 text-zinc-600 flex flex-col items-center justify-center gap-2">
                    <Calendar className="w-10 h-10 stroke-[1]" />
                    <p className="text-xs">No personal training sessions scheduled.</p>
                  </div>
                )}
              </div>

              {/* CTA to trainers */}
              <div className="pt-4 border-t border-zinc-900">
                <button
                  onClick={() => navigateTo('home')}
                  className="w-full bg-neonGreen hover:bg-[#ccff00] text-black font-black text-xs py-3 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  <Dumbbell className="w-3.5 h-3.5" /> Book Trainer Now
                </button>
              </div>
            </div>

            {/* AI Assistant Insight */}
            <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-3xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-neonGreen/5 rounded-full blur-xl pointer-events-none" />
              
              <h4 className="text-xs font-bold text-neonGreen uppercase tracking-widest flex items-center gap-2 mb-3">
                <Award className="w-4 h-4" /> AI Performance Coach
              </h4>
              <p className="text-xs text-zinc-300 leading-relaxed italic">
                "Based on your 3-day calorie records and water logging metrics, you are 200 kcal short of your protein bulk index. Add a protein shake post-workout to maximize muscle recomposition."
              </p>
              
              <span className="text-[9px] font-bold text-zinc-500 block uppercase mt-4">
                Recommended Trainer: Alex Rivers
              </span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
