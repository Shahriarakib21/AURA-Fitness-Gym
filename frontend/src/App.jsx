import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Programs from './sections/Programs';
import Trainers, { trainersData } from './sections/Trainers';
import Pricing from './sections/Pricing';
import Calculator from './sections/Calculator';
import Testimonials from './sections/Testimonials';
import AppPromo from './sections/AppPromo';
import Blog from './sections/Blog';
import Gallery from './sections/Gallery';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

// Components & Widgets
import BookingModal from './components/BookingModal';
import ChatbotWidget from './components/ChatbotWidget';
import FloatingCTA from './components/FloatingCTA';

// Pages
import Dashboard from './pages/Dashboard';
import WorkoutSchedulePage from './pages/WorkoutSchedulePage';
import MealPlannerPage from './pages/MealPlannerPage';
import Auth from './pages/Auth';
import TrainerProfilePage from './pages/TrainerProfilePage';
import Policies from './pages/Policies';

// API & Real-time Sockets
import { authApi } from './utils/api';
import { io } from 'socket.io-client';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedTrainer, setSelectedTrainer] = useState(null);
  const [socket, setSocket] = useState(null);

  // Sync login state on startup
  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('aura_token');
      if (token) {
        try {
          const data = await authApi.getMe();
          setUser(data.user);
          setIsLoggedIn(true);
          
          // Connect sockets
          const socketConn = io('http://localhost:5000');
          socketConn.emit('join', data.user._id);
          setSocket(socketConn);
        } catch (error) {
          console.error('Session expired or server offline');
          handleLogout();
        }
      }
    };
    fetchProfile();
  }, []);

  // Set up Scroll Animations observer
  useEffect(() => {
    const handleScrollReveal = () => {
      const reveals = document.querySelectorAll('.reveal');
      reveals.forEach((el) => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 100; // threshold
        
        if (elementTop < windowHeight - elementVisible) {
          el.classList.add('active');
        } else {
          el.classList.remove('active');
        }
      });
    };

    window.addEventListener('scroll', handleScrollReveal);
    // Initial trigger
    setTimeout(handleScrollReveal, 200);

    return () => window.removeEventListener('scroll', handleScrollReveal);
  }, [currentPage]);

  // Login handler
  const handleLogin = (loginResponse) => {
    localStorage.setItem('aura_token', loginResponse.token);
    setUser(loginResponse.user);
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Connect sockets
    const socketConn = io('http://localhost:5000');
    socketConn.emit('join', loginResponse.user.id);
    setSocket(socketConn);
  };

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem('aura_token');
    setUser(null);
    setIsLoggedIn(false);
    if (socket) {
      socket.disconnect();
      setSocket(null);
    }
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Book session trigger
  const handleBookTrainer = (trainerObj) => {
    setSelectedTrainer(trainerObj);
    setIsBookingOpen(true);
  };

  // View Detailed Profile
  const handleViewTrainerProfile = (trainerObj) => {
    setSelectedTrainer(trainerObj);
    setCurrentPage('trainer-profile');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Navigate helper
  const navigateTo = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen text-zinc-100 bg-darkBg">
      
      {/* Conditionally render navbar if not on auth page */}
      {currentPage !== 'auth' && (
        <Navbar 
          currentPage={currentPage}
          setCurrentPage={navigateTo}
          isLoggedIn={isLoggedIn}
          onLogout={handleLogout}
        />
      )}

      {/* Pages Switch Router */}
      {currentPage === 'home' && (
        <>
          <Hero onStartJourney={() => navigateTo('auth')} />
          <div className="reveal"><About /></div>
          <div className="reveal"><Programs onLearnMore={() => navigateTo('auth')} /></div>
          <div className="reveal"><Trainers onBookTrainer={handleBookTrainer} onViewProfile={handleViewTrainerProfile} /></div>
          <div className="reveal"><Pricing onSelectPlan={() => navigateTo('auth')} /></div>
          <div className="reveal"><Calculator /></div>
          <div className="reveal"><Testimonials /></div>
          <div className="reveal"><AppPromo /></div>
          <div className="reveal"><Blog onArticleClick={() => navigateTo('policies')} /></div>
          <div className="reveal"><Gallery /></div>
          <div className="reveal"><Contact /></div>
          <Footer setCurrentPage={navigateTo} />
        </>
      )}

      {currentPage === 'dashboard' && (
        <Dashboard 
          user={user}
          onLogout={handleLogout}
          navigateTo={navigateTo}
        />
      )}

      {currentPage === 'workout-schedule' && (
        <WorkoutSchedulePage 
          onBackToDashboard={() => navigateTo('dashboard')}
        />
      )}

      {currentPage === 'meal-planner' && (
        <MealPlannerPage 
          onBackToDashboard={() => navigateTo('dashboard')}
        />
      )}

      {currentPage === 'auth' && (
        <Auth 
          onLogin={handleLogin}
          onBackToHome={() => navigateTo('home')}
        />
      )}

      {currentPage === 'trainer-profile' && (
        <TrainerProfilePage 
          trainer={selectedTrainer}
          onBack={() => navigateTo('home')}
          onBookTrainer={handleBookTrainer}
        />
      )}

      {currentPage === 'policies' && (
        <Policies 
          onBackToHome={() => navigateTo('home')}
        />
      )}

      {/* Global Booking Modal overlay */}
      <BookingModal 
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedTrainer={selectedTrainer}
        trainersList={trainersData}
      />

      {/* Floating widgets */}
      {currentPage !== 'auth' && (
        <>
          <FloatingCTA onClick={() => setIsBookingOpen(true)} />
          <ChatbotWidget />
        </>
      )}

    </div>
  );
}
