import React, { useState, useEffect } from 'react';
import { Calendar, Plus, Trash2, ArrowLeft, CheckCircle } from 'lucide-react';
import { workoutApi } from '../utils/api';

export default function WorkoutSchedulePage({ onBackToDashboard }) {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [exercise, setExercise] = useState('');
  const [sets, setSets] = useState(4);
  const [reps, setReps] = useState(10);

  const [schedule, setSchedule] = useState({
    Monday: [],
    Tuesday: [],
    Wednesday: [],
    Thursday: [],
    Friday: [],
    Saturday: [],
    Sunday: []
  });

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  // Load workouts from API
  useEffect(() => {
    const fetchWorkouts = async () => {
      try {
        const res = await workoutApi.getWorkouts();
        const initial = { Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: [], Saturday: [], Sunday: [] };
        res.workouts.forEach(w => {
          if (initial[w.date]) {
            initial[w.date].push(w);
          }
        });
        setSchedule(initial);
      } catch (error) {
        console.error('Error fetching workouts', error);
      }
    };
    fetchWorkouts();
  }, []);

  const handleAddExercise = async (e) => {
    e.preventDefault();
    if (!exercise.trim()) return;

    try {
      const res = await workoutApi.addWorkout({
        name: exercise,
        sets: Number(sets),
        reps: Number(reps),
        date: selectedDay
      });

      setSchedule(prev => ({
        ...prev,
        [selectedDay]: [...prev[selectedDay], res.workout]
      }));

      setExercise('');
    } catch (error) {
      console.error('Error adding exercise', error);
    }
  };

  const handleToggleComplete = async (day, id) => {
    try {
      const res = await workoutApi.toggleWorkout(id);
      setSchedule(prev => ({
        ...prev,
        [day]: prev[day].map(item => item._id === id ? res.workout : item)
      }));
    } catch (error) {
      console.error('Error toggling workout', error);
    }
  };

  const handleDeleteExercise = async (day, id) => {
    try {
      await workoutApi.deleteWorkout(id);
      setSchedule(prev => ({
        ...prev,
        [day]: prev[day].filter(item => item._id !== id)
      }));
    } catch (error) {
      console.error('Error deleting workout', error);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 pt-24 pb-16 px-4 md:px-8 relative grid-bg">
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-neonGreen/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-8 relative z-10">
        
        {/* Back and Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <button 
              onClick={onBackToDashboard}
              className="text-zinc-400 hover:text-white font-bold text-xs flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Dashboard
            </button>
            <h1 className="text-3xl font-black text-white font-montserrat">
              Workout Schedule Planner
            </h1>
            <p className="text-zinc-500 text-xs">Customize your weekly splits and track set completion.</p>
          </div>
        </div>

        {/* Day selector tabs */}
        <div className="flex flex-wrap bg-zinc-900/40 border border-zinc-900 rounded-2xl p-1 gap-1">
          {days.map((d) => (
            <button
              key={d}
              onClick={() => setSelectedDay(d)}
              className={`flex-1 min-w-[90px] py-3 text-xs font-bold rounded-xl transition-all ${
                selectedDay === d
                  ? 'bg-neonGreen text-black font-black shadow-lg'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {d}
              <span className="block text-[8px] opacity-75 font-semibold">
                {schedule[d].length} exercises
              </span>
            </button>
          ))}
        </div>

        {/* Form and Calendar content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Add Exercise Form (col-span 4) */}
          <div className="lg:col-span-4 glass border border-zinc-900 rounded-3xl p-6 space-y-6">
            <h3 className="text-base font-bold text-white font-montserrat border-b border-zinc-900 pb-3">
              Add Exercise to {selectedDay}
            </h3>

            <form onSubmit={handleAddExercise} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Exercise Name</label>
                <input 
                  type="text" 
                  value={exercise}
                  onChange={(e) => setExercise(e.target.value)}
                  placeholder="e.g. Barbell Squats"
                  className="w-full bg-zinc-950 border border-zinc-900 focus:border-neonGreen rounded-lg p-3 text-xs text-white focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Sets</label>
                  <input 
                    type="number" 
                    value={sets}
                    onChange={(e) => setSets(Number(e.target.value))}
                    min="1" max="10"
                    className="w-full bg-zinc-950 border border-zinc-900 focus:border-neonGreen rounded-lg p-3 text-xs text-white focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Reps / Mins</label>
                  <input 
                    type="number" 
                    value={reps}
                    onChange={(e) => setReps(Number(e.target.value))}
                    min="1" max="100"
                    className="w-full bg-zinc-950 border border-zinc-900 focus:border-neonGreen rounded-lg p-3 text-xs text-white focus:outline-none"
                    required
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-neonGreen hover:bg-[#ccff00] text-black font-black py-3 px-6 rounded-xl transition-all text-xs flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Add Exercise
              </button>
            </form>
          </div>

          {/* RIGHT: Selected Day Exercises List (col-span 8) */}
          <div className="lg:col-span-8 bg-zinc-900/30 border border-zinc-900 rounded-3xl p-6 glass min-h-[300px]">
            <h3 className="text-base font-bold text-white font-montserrat border-b border-zinc-900 pb-3 mb-6">
              {selectedDay}'s Schedule
            </h3>

            {schedule[selectedDay].length > 0 ? (
              <ul className="space-y-3">
                {schedule[selectedDay].map((item) => (
                  <li 
                    key={item._id}
                    className={`border p-4 rounded-2xl flex items-center justify-between transition-colors ${
                      item.completed 
                        ? 'bg-zinc-950/20 border-zinc-900 opacity-60' 
                        : 'bg-zinc-950/60 border-zinc-850'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      {/* Completion check toggle */}
                      <button 
                        onClick={() => handleToggleComplete(selectedDay, item._id)}
                        className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                          item.completed 
                            ? 'bg-neonGreen border-neonGreen text-black' 
                            : 'border-zinc-800 hover:border-zinc-500'
                        }`}
                      >
                        {item.completed && <CheckCircle className="w-4 h-4 fill-neonGreen stroke-[3] text-black" />}
                      </button>

                      <div>
                        <h4 className={`text-sm font-bold text-white ${item.completed ? 'line-through text-zinc-500' : ''}`}>
                          {item.name}
                        </h4>
                        <span className="text-[10px] text-zinc-500 font-medium block mt-0.5">
                          {item.sets} Sets x {item.reps} {item.name.toLowerCase().includes('yoga') || item.name.toLowerCase().includes('cardio') ? 'mins' : 'reps'}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDeleteExercise(selectedDay, item._id)}
                      className="p-2 rounded-lg bg-zinc-900 text-zinc-500 hover:text-red-400 border border-zinc-850 hover:border-red-950 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-20 text-zinc-650 flex flex-col items-center justify-center gap-2">
                <Calendar className="w-12 h-12 stroke-[1]" />
                <p className="text-sm">No exercises mapped for {selectedDay}. Rest day!</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
