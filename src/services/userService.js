/**
 * User Service
 * Industry Practice: Organize API calls by domain
 */

import api from './api';

export const userService = {
  // Get user profile
  getProfile: async (userId) => {
    return await api.get(`/users/${userId}`);
  },

  // Get user posts
  getPosts: async (userId) => {
    return await api.get(`/posts?userId=${userId}`);
  },

  // Update user profile
  updateProfile: async (userId, profileData) => {
    return await api.put(`/users/${userId}`, profileData);
  },

  // Get user albums (example of additional endpoint)
  getAlbums: async (userId) => {
    return await api.get(`/albums?userId=${userId}`);
  },

  // Get user todos (example of additional endpoint)
  getTodos: async (userId) => {
    return await api.get(`/todos?userId=${userId}`);
  }
};

export default userService;

