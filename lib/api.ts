/**
 * API service for interacting with the backend
 */

// Use typeof check to ensure process.env is accessed only in environments where it exists
const API_BASE_URL = typeof window !== 'undefined' && window.ENV?.API_URL
  ? window.ENV.API_URL
  : typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_API_URL
    ? process.env.NEXT_PUBLIC_API_URL
    : 'http://localhost:5000/api';

// Add global type for window.ENV
declare global {
  interface Window {
    ENV?: {
      API_URL?: string;
      [key: string]: any;
    };
  }
}

/**
 * Base API request function with authentication
 */
async function apiRequest(endpoint: string, options: RequestInit = {}) {
  // Get token from localStorage if available
  let token = '';
  if (typeof window !== 'undefined') {
    token = localStorage.getItem('auth_token') || '';
  }

  // Set default headers
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  // Make request
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  // Parse response
  const data = await response.json();

  // Handle error responses
  if (!response.ok) {
    throw new Error(data.message || data.error || 'Something went wrong');
  }

  return data;
}

/**
 * Authentication API
 */
export const authApi = {
  /**
   * Get nonce for wallet signature
   */
  getNonce: async (address: string) => {
    return apiRequest('/auth/nonce', {
      method: 'POST',
      body: JSON.stringify({ address }),
    });
  },

  /**
   * Connect wallet with signature
   */
  connectWallet: async (address: string, signature: string) => {
    const response = await apiRequest('/auth/connect-wallet', {
      method: 'POST',
      body: JSON.stringify({ address, signature }),
    });
    
    // Store token in localStorage
    if (typeof window !== 'undefined' && response.data && response.data.token) {
      localStorage.setItem('auth_token', response.data.token);
    }
    
    return response;
  },

  /**
   * Verify token
   */
  verifyToken: async () => {
    return apiRequest('/auth/verify', {
      method: 'POST',
    });
  },

  /**
   * Logout
   */
  logout: async () => {
    try {
      const response = await apiRequest('/auth/logout', {
        method: 'POST',
      });
      
      // Remove token from localStorage
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth_token');
      }
      
      return response;
    } catch (error) {
      // Even if the API call fails, we should still remove the token
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth_token');
      }
      throw error;
    }
  },
};

/**
 * User API
 */
export const userApi = {
  /**
   * Get user profile
   */
  getProfile: async () => {
    return apiRequest('/user/profile', {
      method: 'GET',
    });
  },

  /**
   * Update user profile
   */
  updateProfile: async (data: { name?: string; email?: string; bio?: string }) => {
    return apiRequest('/user/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  /**
   * Get user settings
   */
  getSettings: async () => {
    return apiRequest('/user/settings', {
      method: 'GET',
    });
  },

  /**
   * Update user settings
   */
  updateSettings: async (settings: any) => {
    return apiRequest('/user/settings', {
      method: 'PUT',
      body: JSON.stringify(settings),
    });
  },
};

/**
 * Contracts API
 */
export const contractsApi = {
  /**
   * Get all contracts
   */
  getContracts: async () => {
    return apiRequest('/contracts', {
      method: 'GET',
    });
  },

  /**
   * Get contract by id
   */
  getContract: async (id: string) => {
    return apiRequest(`/contracts/${id}`, {
      method: 'GET',
    });
  },

  /**
   * Add new contract
   */
  addContract: async (data: { name: string; address: string; network: string; description?: string }) => {
    return apiRequest('/contracts', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};

/**
 * Security API
 */
export const securityApi = {
  /**
   * Get security issues
   */
  getIssues: async (contractId?: string) => {
    const endpoint = contractId ? `/security/issues?contractId=${contractId}` : '/security/issues';
    return apiRequest(endpoint, {
      method: 'GET',
    });
  },
};

/**
 * Optimizations API
 */
export const optimizationsApi = {
  /**
   * Get optimization suggestions
   */
  getOptimizations: async (contractId?: string) => {
    const endpoint = contractId ? `/optimizations?contractId=${contractId}` : '/optimizations';
    return apiRequest(endpoint, {
      method: 'GET',
    });
  },
};

/**
 * Notifications API
 */
export const notificationsApi = {
  /**
   * Get user notifications
   */
  getNotifications: async () => {
    return apiRequest('/notifications', {
      method: 'GET',
    });
  },

  /**
   * Mark notification as read
   */
  markAsRead: async (id: string) => {
    return apiRequest(`/notifications/${id}/read`, {
      method: 'PUT',
    });
  },
};