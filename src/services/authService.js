/**
 * Authentication Service
 * Industry Practice: Separate services for different domains
 */

import api from './api';

export const authService = {
  // Login
  login: async (credentials) => {
    // Simulating login - replace with your actual endpoint
    const user = await api.get('/users/1', { includeAuth: false });
    const token = `fake-jwt-token-${Date.now()}`;
    
    return {
      user: {
        id: user.id,
        name: user.name,
        email: credentials.email || user.email,
        companyId: credentials.companyId || '1234'
      },
      token
    };
  },

  // Signup
  signup: async (userData) => {
    // Simulating signup - replace with your actual endpoint
    const newUser = await api.post('/users', userData, { includeAuth: false });
    const token = `fake-jwt-token-${Date.now()}`;
    
    return {
      user: {
        ...newUser,
        companyId: userData.companyId
      },
      token
    };
  },

  // Verify Token
  verifyToken: async () => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      throw new Error('No token found');
    }
    
    // Simulating token verification
    const user = await api.get('/users/1');
    
    return {
      user,
      token
    };
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
  }
};

export default authService;

