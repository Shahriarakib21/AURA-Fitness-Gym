import mongoose from 'mongoose';
import User from '../models/User.js';

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);

    // Auto-seed trainers
    const trainerCount = await User.countDocuments({ role: 'trainer' });
    if (trainerCount === 0) {
      console.log('Seeding initial elite trainers into database...');
      await User.create([
        {
          name: "Alex Rivers",
          email: "alex.rivers@aurafitness.com",
          password: "password123",
          role: "trainer",
          specialty: "Strength & Hypertrophy",
          experience: "8+ Years Exp",
          bio: "Specializes in progressive overload mechanics, compound lifts, and custom powerbuilding regimens designed to maximize lean gains.",
          rating: 4.9,
          image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&q=80&w=600"
        },
        {
          name: "Sarah Jenkins",
          email: "sarah.jenkins@aurafitness.com",
          password: "password123",
          role: "trainer",
          specialty: "Cardio & HIIT Conditioning",
          experience: "6+ Years Exp",
          bio: "Certified metabolic conditioning coach. Focuses on fat loss, VO2 Max improvement, and athletic agility workouts that burn calories fast.",
          rating: 4.8,
          image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&q=80&w=600"
        },
        {
          name: "David Vance",
          email: "david.vance@aurafitness.com",
          password: "password123",
          role: "trainer",
          specialty: "Nutrition & Fat Loss",
          experience: "10+ Years Exp",
          bio: "Registered dietitian combining science-backed macronutrient cycles with moderate resistance training to stimulate body recomposition.",
          rating: 5.0,
          image: "https://images.unsplash.com/photo-1507398941214-572c25f4b1bc?auto=format&fit=crop&q=80&w=600"
        },
        {
          name: "Emma Stone",
          email: "emma.stone@aurafitness.com",
          password: "password123",
          role: "trainer",
          specialty: "Yoga & Flexibility Master",
          experience: "5+ Years Exp",
          bio: "Passionate Vinyasa and mobility instructor combining flexibility techniques with core strengthening. Guides clients to reduce stiffness.",
          rating: 4.7,
          image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=600"
        }
      ]);
      console.log('Trainer seeding complete!');
    }
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};
