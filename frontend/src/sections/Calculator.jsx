import React, { useState } from 'react';
import { Calculator as CalcIcon, Droplet, Flame, Scale, Check } from 'lucide-react';

export default function Calculator() {
  const [activeTab, setActiveTab] = useState('bmi');

  // BMI State
  const [bmiWeight, setBmiWeight] = useState(70);
  const [bmiHeight, setBmiHeight] = useState(175);
  const [bmiResult, setBmiResult] = useState(null);
  const [bmiCategory, setBmiCategory] = useState('');

  // Calorie State
  const [calAge, setCalAge] = useState(25);
  const [calGender, setCalGender] = useState('male');
  const [calWeight, setCalWeight] = useState(70);
  const [calHeight, setCalHeight] = useState(175);
  const [calActivity, setCalActivity] = useState(1.55); // moderate
  const [calResult, setCalResult] = useState(null);

  // Water State
  const [waterWeight, setWaterWeight] = useState(70);
  const [waterActivity, setWaterActivity] = useState('active'); // active or sedentary
  const [waterResult, setWaterResult] = useState(null);

  // Calculate BMI
  const handleCalculateBmi = (e) => {
    e.preventDefault();
    const heightM = bmiHeight / 100;
    const bmi = bmiWeight / (heightM * heightM);
    const score = parseFloat(bmi.toFixed(1));
    setBmiResult(score);

    if (score < 18.5) setBmiCategory('Underweight');
    else if (score >= 18.5 && score < 25) setBmiCategory('Normal weight');
    else if (score >= 25 && score < 30) setBmiCategory('Overweight');
    else setBmiCategory('Obese');
  };

  // Calculate Calories
  const handleCalculateCalories = (e) => {
    e.preventDefault();
    let bmr = 0;
    if (calGender === 'male') {
      bmr = 88.362 + (13.397 * calWeight) + (4.799 * calHeight) - (5.677 * calAge);
    } else {
      bmr = 447.593 + (9.247 * calWeight) + (3.098 * calHeight) - (4.330 * calAge);
    }
    const tdee = Math.round(bmr * calActivity);
    setCalResult({
      maintenance: tdee,
      weightLoss: tdee - 500,
      weightGain: tdee + 350
    });
  };

  // Calculate Water
  const handleCalculateWater = (e) => {
    e.preventDefault();
    // Base intake: 35ml per kg
    let intake = waterWeight * 35;
    if (waterActivity === 'active') {
      intake += 750; // add extra 750ml for workouts
    }
    const liters = parseFloat((intake / 1000).toFixed(2));
    setWaterResult({
      liters: liters,
      glasses: Math.round(intake / 250) // 250ml per glass
    });
  };

  return (
    <section id="calculators" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-neonGreen/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs font-bold text-neonGreen uppercase tracking-widest block font-inter">INTELLIGENT MEASURES</span>
          <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
            Fitness Calculators.
          </h2>
          <p className="text-zinc-400 text-sm max-w-md mx-auto">
            Get instant calculations to plan your daily calories, hydration targets, and body mass benchmarks.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex bg-zinc-950 border border-zinc-900 rounded-xl p-1 mb-8 max-w-md mx-auto">
          <button
            onClick={() => setActiveTab('bmi')}
            className={`flex-1 py-3 text-xs md:text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${
              activeTab === 'bmi' 
                ? 'bg-neonGreen text-black shadow-lg font-black' 
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Scale className="w-4 h-4" />
            BMI
          </button>
          
          <button
            onClick={() => setActiveTab('calorie')}
            className={`flex-1 py-3 text-xs md:text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${
              activeTab === 'calorie' 
                ? 'bg-neonGreen text-black shadow-lg font-black' 
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Flame className="w-4 h-4" />
            Calories
          </button>

          <button
            onClick={() => setActiveTab('water')}
            className={`flex-1 py-3 text-xs md:text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${
              activeTab === 'water' 
                ? 'bg-neonGreen text-black shadow-lg font-black' 
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Droplet className="w-4 h-4" />
            Water Intake
          </button>
        </div>

        {/* Main Glass Box */}
        <div className="glass p-6 md:p-10 rounded-3xl border border-zinc-900 shadow-2xl">
          
          {/* TAB 1: BMI */}
          {activeTab === 'bmi' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <form onSubmit={handleCalculateBmi} className="space-y-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Scale className="w-5 h-5 text-neonGreen" /> Body Mass Index (BMI)
                </h3>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-zinc-400 font-bold">
                    <span>WEIGHT</span>
                    <span className="text-neonGreen">{bmiWeight} kg</span>
                  </div>
                  <input
                    type="range" min="40" max="150"
                    value={bmiWeight}
                    onChange={(e) => setBmiWeight(Number(e.target.value))}
                    className="w-full accent-neonGreen bg-zinc-900 h-2 rounded-lg"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-zinc-400 font-bold">
                    <span>HEIGHT</span>
                    <span className="text-neonGreen">{bmiHeight} cm</span>
                  </div>
                  <input
                    type="range" min="120" max="220"
                    value={bmiHeight}
                    onChange={(e) => setBmiHeight(Number(e.target.value))}
                    className="w-full accent-neonGreen bg-zinc-900 h-2 rounded-lg"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-neonGreen text-black font-bold py-3 px-6 rounded-xl hover:bg-[#ccff00] transition-colors"
                >
                  Calculate BMI
                </button>
              </form>

              {/* Result display */}
              <div className="flex flex-col justify-center bg-zinc-950/60 border border-zinc-900 rounded-2xl p-6 text-center">
                {bmiResult ? (
                  <div className="space-y-4">
                    <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">YOUR BMI SCORE</span>
                    <h4 className="text-5xl font-black text-white font-montserrat">{bmiResult}</h4>
                    <span className={`inline-block px-3 py-1.5 rounded-full text-xs font-bold ${
                      bmiCategory === 'Normal weight' ? 'bg-green-500/10 text-green-400' : 'bg-orange-500/10 text-orange-400'
                    }`}>
                      {bmiCategory}
                    </span>
                    <p className="text-xs text-zinc-400 leading-relaxed max-w-xs mx-auto">
                      {bmiCategory === 'Normal weight' 
                        ? 'Great job! You maintain a balanced weight index. Keep up the high physical training!'
                        : 'A healthy range is between 18.5 and 24.9. Consider checking our targeted programs.'
                      }
                    </p>
                  </div>
                ) : (
                  <div className="text-zinc-500 flex flex-col items-center gap-2">
                    <CalcIcon className="w-12 h-12 stroke-[1]" />
                    <span className="text-xs font-semibold">Enter details to calculate score</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: CALORIES */}
          {activeTab === 'calorie' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <form onSubmit={handleCalculateCalories} className="space-y-5">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Flame className="w-5 h-5 text-neonGreen" /> Calorie Calculator (TDEE)
                </h3>
                
                {/* Gender & Age */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs text-zinc-400 font-bold uppercase">GENDER</label>
                    <div className="flex bg-zinc-900 border border-zinc-800 rounded-lg p-0.5">
                      <button
                        type="button"
                        onClick={() => setCalGender('male')}
                        className={`flex-1 py-2 text-xs font-bold rounded-md transition-colors ${
                          calGender === 'male' ? 'bg-zinc-800 text-white' : 'text-zinc-400'
                        }`}
                      >
                        Male
                      </button>
                      <button
                        type="button"
                        onClick={() => setCalGender('female')}
                        className={`flex-1 py-2 text-xs font-bold rounded-md transition-colors ${
                          calGender === 'female' ? 'bg-zinc-800 text-white' : 'text-zinc-400'
                        }`}
                      >
                        Female
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs text-zinc-400 font-bold uppercase">AGE</label>
                    <input
                      type="number"
                      value={calAge}
                      onChange={(e) => setCalAge(Number(e.target.value))}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:outline-none focus:border-neonGreen"
                    />
                  </div>
                </div>

                {/* Weight & Height */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs text-zinc-400 font-bold uppercase">WEIGHT (KG)</label>
                    <input
                      type="number"
                      value={calWeight}
                      onChange={(e) => setCalWeight(Number(e.target.value))}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-zinc-400 font-bold uppercase">HEIGHT (CM)</label>
                    <input
                      type="number"
                      value={calHeight}
                      onChange={(e) => setCalHeight(Number(e.target.value))}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-sm text-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Activity level */}
                <div className="space-y-2">
                  <label className="text-xs text-zinc-400 font-bold uppercase">ACTIVITY LEVEL</label>
                  <select
                    value={calActivity}
                    onChange={(e) => setCalActivity(Number(e.target.value))}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-xs text-white focus:outline-none"
                  >
                    <option value="1.2">Sedentary (No workouts)</option>
                    <option value="1.375">Light (1-2 days/week)</option>
                    <option value="1.55">Moderate (3-5 days/week)</option>
                    <option value="1.725">Active (6-7 days/week)</option>
                    <option value="1.9">Athlete (Elite workouts)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-neonGreen text-black font-bold py-3 px-6 rounded-xl hover:bg-[#ccff00] transition-colors mt-2"
                >
                  Calculate TDEE
                </button>
              </form>

              {/* Result display */}
              <div className="flex flex-col justify-center bg-zinc-950/60 border border-zinc-900 rounded-2xl p-6">
                {calResult ? (
                  <div className="space-y-5">
                    <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest block text-center">DAILY ENERGY EXPENDITURE</span>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center bg-zinc-900/50 p-3 rounded-lg border border-zinc-900">
                        <span className="text-xs text-zinc-400 font-bold">MAINTENANCE CALORIES</span>
                        <span className="text-lg font-black text-white">{calResult.maintenance} kcal</span>
                      </div>
                      
                      <div className="flex justify-between items-center bg-green-500/5 p-3 rounded-lg border border-green-500/10">
                        <span className="text-xs text-green-400 font-bold">WEIGHT LOSS DEFICIT</span>
                        <span className="text-lg font-black text-green-400">{calResult.weightLoss} kcal</span>
                      </div>

                      <div className="flex justify-between items-center bg-blue-500/5 p-3 rounded-lg border border-blue-500/10">
                        <span className="text-xs text-blue-400 font-bold">MUSCLE GAIN BULK</span>
                        <span className="text-lg font-black text-blue-400">{calResult.weightGain} kcal</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-zinc-500 flex flex-col items-center gap-2 text-center">
                    <CalcIcon className="w-12 h-12 stroke-[1]" />
                    <span className="text-xs font-semibold">Enter details to calculate TDEE calories</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: WATER */}
          {activeTab === 'water' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <form onSubmit={handleCalculateWater} className="space-y-6">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Droplet className="w-5 h-5 text-neonGreen" /> Daily Water Intake
                </h3>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-zinc-400 font-bold">
                    <span>WEIGHT</span>
                    <span className="text-neonGreen">{waterWeight} kg</span>
                  </div>
                  <input
                    type="range" min="40" max="150"
                    value={waterWeight}
                    onChange={(e) => setWaterWeight(Number(e.target.value))}
                    className="w-full accent-neonGreen bg-zinc-900 h-2 rounded-lg"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs text-zinc-400 font-bold uppercase block">DAILY ACTIVITY</label>
                  <div className="flex bg-zinc-900 border border-zinc-800 rounded-lg p-0.5">
                    <button
                      type="button"
                      onClick={() => setWaterActivity('sedentary')}
                      className={`flex-1 py-2.5 text-xs font-bold rounded-md transition-colors ${
                        waterActivity === 'sedentary' ? 'bg-zinc-800 text-white' : 'text-zinc-400'
                      }`}
                    >
                      Sedentary
                    </button>
                    <button
                      type="button"
                      onClick={() => setWaterActivity('active')}
                      className={`flex-1 py-2.5 text-xs font-bold rounded-md transition-colors ${
                        waterActivity === 'active' ? 'bg-zinc-800 text-white' : 'text-zinc-400'
                      }`}
                    >
                      Active Workouts
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-neonGreen text-black font-bold py-3 px-6 rounded-xl hover:bg-[#ccff00] transition-colors"
                >
                  Calculate Hydration
                </button>
              </form>

              {/* Result display */}
              <div className="flex flex-col justify-center bg-zinc-950/60 border border-zinc-900 rounded-2xl p-6 text-center">
                {waterResult ? (
                  <div className="space-y-4">
                    <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">RECOMMENDED WATER INTAKE</span>
                    <h4 className="text-5xl font-black text-white font-montserrat flex items-center justify-center gap-1.5">
                      {waterResult.liters} <span className="text-xl font-bold text-zinc-400">Liters</span>
                    </h4>
                    <span className="inline-block px-3 py-1.5 bg-blue-500/10 text-blue-400 rounded-full text-xs font-bold">
                      ~ {waterResult.glasses} Glasses (250ml)
                    </span>
                    <p className="text-xs text-zinc-400 leading-relaxed max-w-xs mx-auto">
                      Hydration supports joint lubrication, muscle recovery, protein synthesis, and cognitive alertness. Drink periodically!
                    </p>
                  </div>
                ) : (
                  <div className="text-zinc-500 flex flex-col items-center gap-2">
                    <CalcIcon className="w-12 h-12 stroke-[1]" />
                    <span className="text-xs font-semibold">Enter details to calculate water target</span>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
