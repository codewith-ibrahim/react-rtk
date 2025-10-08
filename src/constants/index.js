/**
 * Application Constants
 * Industry Practice: Centralize all constants
 */

// API Constants
export const API_ENDPOINTS = {
  USERS: '/users',
  POSTS: '/posts',
  ALBUMS: '/albums',
  TODOS: '/todos',
};

// Route Constants
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  DASHBOARD: '/dashboard',
};

// Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  THEME: 'theme',
};

// Status Constants
export const STATUS = {
  IDLE: 'idle',
  LOADING: 'loading',
  SUCCEEDED: 'succeeded',
  FAILED: 'failed',
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
};

export default {
  API_ENDPOINTS,
  ROUTES,
  STORAGE_KEYS,
  STATUS,
  ERROR_MESSAGES,
};

