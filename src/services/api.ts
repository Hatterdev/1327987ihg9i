import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://fintyh-backend.onrender.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add wallet address to headers
api.interceptors.request.use((config) => {
  const walletAddress = localStorage.getItem('walletAddress');
  if (walletAddress) {
    config.headers['X-Wallet-Address'] = walletAddress;
  }
  
  // Add API key if available
  const apiKey = import.meta.env.VITE_API_KEY;
  if (apiKey) {
    config.headers['X-API-Key'] = apiKey;
  }
  
  return config;
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const errorMessage = error.response?.data?.message || error.message;
    console.error('API Error:', errorMessage);
    
    // Handle specific error codes
    if (error.response?.status === 403) {
      localStorage.removeItem('walletAddress');
      localStorage.removeItem('userProfile');
      window.location.reload();
    }
    
    return Promise.reject(error);
  }
);

export default api;