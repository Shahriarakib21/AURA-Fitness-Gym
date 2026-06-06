import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, User, CheckCircle } from 'lucide-react';
import { authApi, bookingApi } from '../utils/api';

export default function BookingModal({ isOpen, onClose, selectedTrainer, trainersList }) {
  const [trainer, setTrainer] = useState('');
  const [trainerId, setTrainerId] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('10:00 AM');
  const [booked, setBooked] = useState(false);
  const [dbTrainers, setDbTrainers] = useState([]);

  useEffect(() => {
    const fetchTrainers = async () => {
      try {
        const res = await authApi.getTrainers();
        setDbTrainers(res.trainers);

        if (res.trainers.length > 0) {
          const matched = res.trainers.find(t => t.name === (selectedTrainer?.name || selectedTrainer));
          if (matched) {
            setTrainer(matched.name);
            setTrainerId(matched._id);
          } else {
            setTrainer(res.trainers[0].name);
            setTrainerId(res.trainers[0]._id);
          }
        }
      } catch (err) {
        console.error('Error loading trainers', err);
      }
    };
    if (isOpen) {
      fetchTrainers();
    }
  }, [isOpen, selectedTrainer]);

  if (!isOpen) return null;

  const times = ['08:00 AM', '10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM'];

  // Generate next 7 days
  const getNextSevenDays = () => {
    const dates = [];
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    for (let i = 1; i <= 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      dates.push({
        raw: d.toISOString().split('T')[0],
        formatted: d.toLocaleDateString('en-US', options)
      });
    }
    return dates;
  };

  const availableDates = getNextSevenDays();

  const handleBook = async (e) => {
    e.preventDefault();
    if (!trainerId || !date || !time) return;

    try {
      await bookingApi.addBooking({
        trainerId,
        date,
        time
      });

      setBooked(true);
      setTimeout(() => {
        setBooked(false);
        onClose();
        // Force refresh page or reload bookings in parent if required, or simple location reload to sync
        window.location.reload();
      }, 2000);
    } catch (error) {
      console.error('Error booking session', error);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md" 
        onClick={onClose}
      />
      
      {/* Modal Card */}
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl glass-bright border border-zinc-800 p-6 z-10 animate-float shadow-2xl">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {booked ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <CheckCircle className="w-16 h-16 text-neonGreen mb-4 animate-bounce" />
            <h3 className="text-2xl font-bold text-white mb-2">Session Booked!</h3>
            <p className="text-zinc-400">
              Your appointment with <span className="text-neonGreen font-semibold">{trainer}</span> has been confirmed.
            </p>
            <p className="text-xs text-zinc-500 mt-4">Syncing to your User Dashboard...</p>
          </div>
        ) : (
          <form onSubmit={handleBook} className="space-y-6">
            <div className="border-b border-zinc-800 pb-4">
              <h3 className="text-2xl font-bold text-white">Book a Session</h3>
              <p className="text-zinc-400 text-sm">Select details for your personalized training session.</p>
            </div>

            {/* Trainer Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
                <User className="w-4 h-4 text-neonGreen" /> Personal Trainer
              </label>
              <select 
                value={trainerId}
                onChange={(e) => {
                  setTrainerId(e.target.value);
                  const matched = dbTrainers.find(t => t._id === e.target.value);
                  if (matched) setTrainer(matched.name);
                }}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-white focus:outline-none focus:border-neonGreen transition-colors"
                required
              >
                <option value="" disabled>Select Trainer</option>
                {dbTrainers && dbTrainers.map((t) => (
                  <option key={t._id} value={t._id}>{t.name}</option>
                ))}
              </select>
            </div>

            {/* Date Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-neonGreen" /> Choose Date
              </label>
              <div className="grid grid-cols-3 gap-2 max-h-32 overflow-y-auto pr-1">
                {availableDates.map((d) => (
                  <button
                    key={d.raw}
                    type="button"
                    onClick={() => setDate(d.formatted)}
                    className={`p-2 rounded-lg text-center text-xs font-medium border transition-all ${
                      date === d.formatted
                        ? 'bg-neonGreen text-black border-neonGreen font-bold'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                    }`}
                  >
                    {d.formatted}
                  </button>
                ))}
              </div>
            </div>

            {/* Time Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
                <Clock className="w-4 h-4 text-neonGreen" /> Available Slots
              </label>
              <div className="grid grid-cols-3 gap-2">
                {times.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTime(t)}
                    className={`p-2 rounded-lg text-xs font-medium border transition-all ${
                      time === t
                        ? 'bg-neonGreen text-black border-neonGreen font-bold'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!trainer || !date || !time}
              className="w-full bg-neonGreen text-black font-bold py-3.5 px-6 rounded-xl hover:bg-[#ccff00] transition-all duration-300 shadow-[0_0_15px_rgba(57,255,20,0.3)] hover:shadow-[0_0_25px_rgba(57,255,20,0.5)] transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
            >
              Confirm Training Session
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
