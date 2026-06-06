import React, { useState, useEffect } from 'react';
import { Apple, Plus, Trash2, ArrowLeft, Heart, Sparkles } from 'lucide-react';
import { mealApi } from '../utils/api';

export default function MealPlannerPage({ onBackToDashboard }) {
  const [mealType, setMealType] = useState('Breakfast');
  const [foodName, setFoodName] = useState('');
  const [calories, setCalories] = useState(250);
  const [protein, setProtein] = useState(20);

  const [meals, setMeals] = useState({
    Breakfast: [],
    Lunch: [],
    Dinner: [],
    Snacks: []
  });

  const mealCategories = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];

  // Load meals from API
  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const res = await mealApi.getMeals();
        const initial = { Breakfast: [], Lunch: [], Dinner: [], Snacks: [] };
        res.meals.forEach(m => {
          if (initial[m.mealType]) {
            initial[m.mealType].push(m);
          }
        });
        setMeals(initial);
      } catch (error) {
        console.error('Error fetching meals', error);
      }
    };
    fetchMeals();
  }, []);

  const handleAddFood = async (e) => {
    e.preventDefault();
    if (!foodName.trim()) return;

    try {
      const res = await mealApi.addMeal({
        name: foodName,
        calories: Number(calories),
        protein: Number(protein),
        mealType: mealType
      });

      setMeals(prev => ({
        ...prev,
        [mealType]: [...prev[mealType], res.meal]
      }));

      setFoodName('');
    } catch (error) {
      console.error('Error logging food', error);
    }
  };

  const handleDeleteFood = async (cat, id) => {
    try {
      await mealApi.deleteMeal(id);
      setMeals(prev => ({
        ...prev,
        [cat]: prev[cat].filter(item => item._id !== id)
      }));
    } catch (error) {
      console.error('Error deleting food', error);
    }
  };

  // Calculate totals
  const totalCalories = Object.values(meals).flat().reduce((sum, item) => sum + item.calories, 0);
  const totalProtein = Object.values(meals).flat().reduce((sum, item) => sum + item.protein, 0);

  return (
    <div className="min-h-screen bg-zinc-950 pt-24 pb-16 px-4 md:px-8 relative grid-bg">
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-electricBlue/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-8 relative z-10">
        
        {/* Back and Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <button 
              onClick={onBackToDashboard}
              className="text-zinc-400 hover:text-white font-bold text-xs flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Dashboard
            </button>
            <h1 className="text-3xl font-black text-white font-montserrat">
              Macro Meal Planner
            </h1>
            <p className="text-zinc-500 text-xs">Log daily macros and coordinate calorie guidelines.</p>
          </div>
        </div>

        {/* Totals Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-zinc-900/40 border border-zinc-900 rounded-3xl p-6 glass">
          
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">DAILY CALORIES INTAKE</span>
            <div className="flex items-baseline text-white">
              <span className="text-3xl font-black">{totalCalories}</span>
              <span className="text-zinc-500 text-xs ml-1">/ 2200 kcal</span>
            </div>
            <div className="w-full bg-zinc-950 h-2.5 rounded-full overflow-hidden border border-zinc-900">
              <div 
                className="bg-gradient-to-r from-neonGreen to-[#ccff00] h-full transition-all duration-500" 
                style={{ width: `${Math.min((totalCalories / 2200) * 100, 100)}%` }}
              />
            </div>
          </div>

          <div className="space-y-2 border-y md:border-y-0 md:border-x border-zinc-900 py-4 md:py-0 md:px-6">
            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest block">DAILY PROTEIN TARGET</span>
            <div className="flex items-baseline text-white">
              <span className="text-3xl font-black text-electricBlue">{totalProtein}g</span>
              <span className="text-zinc-500 text-xs ml-1">/ 140g target</span>
            </div>
            <div className="w-full bg-zinc-950 h-2.5 rounded-full overflow-hidden border border-zinc-900">
              <div 
                className="bg-gradient-to-r from-electricBlue to-blue-500 h-full transition-all duration-500" 
                style={{ width: `${Math.min((totalProtein / 140) * 100, 100)}%` }}
              />
            </div>
          </div>

          <div className="flex flex-col justify-center space-y-1">
            <span className="text-[9px] font-bold text-neonGreen uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> AI Nutrition Guard
            </span>
            <p className="text-xs text-zinc-400 leading-normal">
              {totalProtein < 100 
                ? "Your protein target is still low. Try logging a high protein snack or supplement to prevent recovery delays."
                : "Excellent macro balance! You hit the required protein synthesis index."
              }
            </p>
          </div>

        </div>

        {/* Input Form & Lists Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Add Food Form (col 4) */}
          <div className="lg:col-span-4 glass border border-zinc-900 rounded-3xl p-6 space-y-6">
            <h3 className="text-base font-bold text-white font-montserrat border-b border-zinc-900 pb-3">
              Log Food Item
            </h3>

            <form onSubmit={handleAddFood} className="space-y-4">
              
              <div className="space-y-1">
                <label className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Meal Category</label>
                <select 
                  value={mealType}
                  onChange={(e) => setMealType(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-900 focus:border-neonGreen rounded-lg p-3 text-xs text-white focus:outline-none"
                >
                  {mealCategories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Food Name</label>
                <input 
                  type="text" 
                  value={foodName}
                  onChange={(e) => setFoodName(e.target.value)}
                  placeholder="e.g. Scrambled Eggs (3)"
                  className="w-full bg-zinc-950 border border-zinc-900 focus:border-neonGreen rounded-lg p-3 text-xs text-white focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Calories</label>
                  <input 
                    type="number" 
                    value={calories}
                    onChange={(e) => setCalories(Number(e.target.value))}
                    min="0" max="2000"
                    className="w-full bg-zinc-950 border border-zinc-900 focus:border-neonGreen rounded-lg p-3 text-xs text-white focus:outline-none"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Protein (g)</label>
                  <input 
                    type="number" 
                    value={protein}
                    onChange={(e) => setProtein(Number(e.target.value))}
                    min="0" max="150"
                    className="w-full bg-zinc-950 border border-zinc-900 focus:border-neonGreen rounded-lg p-3 text-xs text-white focus:outline-none"
                    required
                  />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-neonGreen hover:bg-[#ccff00] text-black font-black py-3 px-6 rounded-xl transition-all text-xs flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Log Food
              </button>

            </form>
          </div>

          {/* Meals Categories lists (col 8) */}
          <div className="lg:col-span-8 space-y-6">
            {mealCategories.map((cat) => (
              <div 
                key={cat}
                className="bg-zinc-900/30 border border-zinc-900 rounded-3xl p-6 glass"
              >
                <div className="flex justify-between items-center border-b border-zinc-900 pb-3 mb-4">
                  <h4 className="text-sm font-bold text-white font-montserrat flex items-center gap-2">
                    <Apple className="w-4 h-4 text-neonGreen" /> {cat}
                  </h4>
                  <span className="text-[10px] text-zinc-500 font-bold uppercase">
                    {meals[cat].reduce((sum, item) => sum + item.calories, 0)} kcal total
                  </span>
                </div>

                {meals[cat].length > 0 ? (
                  <ul className="space-y-2">
                    {meals[cat].map((food) => (
                      <li 
                        key={food._id}
                        className="bg-zinc-950/60 border border-zinc-850 p-3 rounded-xl flex justify-between items-center text-xs"
                      >
                        <div>
                          <h5 className="font-bold text-zinc-200">{food.name}</h5>
                          <span className="text-[10px] text-zinc-500 mt-0.5 block">
                            {food.calories} kcal • {food.protein}g protein
                          </span>
                        </div>
                        <button
                          onClick={() => handleDeleteFood(cat, food._id)}
                          className="p-1.5 rounded bg-zinc-900 text-zinc-500 hover:text-red-400 border border-zinc-850 hover:border-red-950 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[10px] text-zinc-650 italic py-2">No food logged for {cat.toLowerCase()} yet.</p>
                )}
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}
