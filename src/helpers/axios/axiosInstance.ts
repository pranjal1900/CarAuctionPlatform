
import axios from 'axios';


// Create an Axios instance
// const baseURL ='https://car-auction-platform-eight.vercel.app';
// const baseURL ='http://localhost:3000';

const url = process.env.PRODUCTION === "false" ? 'http://localhost:3000' : 'https://car-auction-platform-eight.vercel.app' ;

const api = axios.create({
  url,
  withCredentials: true // This enables sending cookies automatically with each request
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
