import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Inject Bearer token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('aura_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// API Helper Endpoints
export const authApi = {
  login: async (email, password) => {
    const res = await API.post('/auth/login', { email, password });
    return res.data;
  },
  register: async (name, email, password) => {
    const res = await API.post('/auth/register', { name, email, password });
    return res.data;
  },
  getMe: async () => {
    const res = await API.get('/auth/me');
    return res.data;
  },
  updateMe: async (data) => {
    const res = await API.put('/auth/me', data);
    return res.data;
  },
  getTrainers: async () => {
    const res = await API.get('/auth/trainers');
    return res.data;
  }
};

export const workoutApi = {
  getWorkouts: async () => {
    const res = await API.get('/workouts');
    return res.data;
  },
  addWorkout: async (workoutData) => {
    const res = await API.post('/workouts', workoutData);
    return res.data;
  },
  toggleWorkout: async (id) => {
    const res = await API.put(`/workouts/${id}`);
    return res.data;
  },
  deleteWorkout: async (id) => {
    const res = await API.delete(`/workouts/${id}`);
    return res.data;
  }
};

export const mealApi = {
  getMeals: async () => {
    const res = await API.get('/meals');
    return res.data;
  },
  addMeal: async (mealData) => {
    const res = await API.post('/meals', mealData);
    return res.data;
  },
  deleteMeal: async (id) => {
    const res = await API.delete(`/meals/${id}`);
    return res.data;
  }
};

export const bookingApi = {
  getBookings: async () => {
    const res = await API.get('/bookings');
    return res.data;
  },
  addBooking: async (bookingData) => {
    const res = await API.post('/bookings', bookingData);
    return res.data;
  },
  deleteBooking: async (id) => {
    const res = await API.delete(`/bookings/${id}`);
    return res.data;
  }
};

export const paymentApi = {
  processPayment: async (plan, amount) => {
    const res = await API.post('/payments/checkout', { plan, amount });
    return res.data;
  }
};

export default API;
