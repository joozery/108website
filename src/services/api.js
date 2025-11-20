// Use absolute URL for direct connection to backend
// In production, set VITE_API_URL environment variable
// Note: Port 5000 is often used by AirPlay on macOS, so we use 5001
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

// Helper function for API calls
async function apiCall(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = localStorage.getItem('adminToken');

  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    
    // Check if response is ok
    if (!response.ok) {
      // Try to get error message from response
      let errorMessage = `API request failed with status ${response.status}`;
      try {
        const errorData = await response.json();
        errorMessage = errorData.error || errorMessage;
      } catch (e) {
        // If response is not JSON, get text
        try {
          const text = await response.text();
          errorMessage = text || errorMessage;
        } catch (e2) {
          // If can't read text either, use default message
        }
      }
      throw new Error(errorMessage);
    }

    // Check if response has content
    const contentType = response.headers.get('content-type');
    const contentLength = response.headers.get('content-length');
    
    // If no content, return success
    if (contentLength === '0' || !contentType) {
      return { success: true };
    }
    
    // Try to parse as JSON
    if (contentType && contentType.includes('application/json')) {
      try {
        const data = await response.json();
        return data;
      } catch (e) {
        throw new Error('Invalid JSON response from server');
      }
    } else {
      // If not JSON, return text
      const text = await response.text();
      return { success: true, data: text };
    }
  } catch (error) {
    console.error('API Error:', error);
    // If it's a network error, provide more helpful message
    if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
      throw new Error('ไม่สามารถเชื่อมต่อกับ server ได้ กรุณาตรวจสอบว่า backend server กำลังรันอยู่ที่ port 5001');
    }
    throw error;
  }
}

// Auth API
export const authAPI = {
  login: async (email, password) => {
    return apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },
  getMe: async () => {
    return apiCall('/auth/me');
  },
};

// Blog API
export const blogAPI = {
  getAll: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiCall(`/blog${queryString ? `?${queryString}` : ''}`, {
      method: 'GET',
    });
  },
  getById: async (id) => {
    return apiCall(`/blog/${id}`);
  },
  create: async (data) => {
    return apiCall('/blog', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  update: async (id, data) => {
    return apiCall(`/blog/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },
  delete: async (id) => {
    return apiCall(`/blog/${id}`, {
      method: 'DELETE',
    });
  },
};

// Products API
export const productsAPI = {
  getAll: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiCall(`/products${queryString ? `?${queryString}` : ''}`);
  },
  getById: async (id) => {
    return apiCall(`/products/${id}`);
  },
  create: async (data) => {
    return apiCall('/products', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  update: async (id, data) => {
    return apiCall(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },
  delete: async (id) => {
    return apiCall(`/products/${id}`, {
      method: 'DELETE',
    });
  },
};

// Upload API
export const uploadAPI = {
  uploadImage: async (file) => {
    const formData = new FormData();
    formData.append('image', file);

    const token = localStorage.getItem('adminToken');
    
    if (!token) {
      throw new Error('กรุณาเข้าสู่ระบบก่อนอัพโหลดรูปภาพ');
    }

    try {
      const response = await fetch(`${API_BASE_URL}/upload/image`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          // Don't set Content-Type header, let browser set it with boundary for FormData
        },
        body: formData,
      });

      // Check if response is ok before parsing JSON
      if (!response.ok) {
        let errorMessage = 'Upload failed';
        try {
          const errorData = await response.json();
          errorMessage = errorData.error || errorMessage;
        } catch (e) {
          errorMessage = `HTTP ${response.status}: ${response.statusText}`;
        }
        throw new Error(errorMessage);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Upload API error:', error);
      throw error;
    }
  },
  uploadImages: async (files) => {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('images', file);
    });

    const token = localStorage.getItem('adminToken');
    const response = await fetch(`${API_BASE_URL}/upload/images`, {
      method: 'POST',
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: formData,
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || 'Upload failed');
    }

    return data;
  },
  deleteImage: async (publicId) => {
    return apiCall(`/upload/image/${publicId}`, {
      method: 'DELETE',
    });
  },
};

// Hero API
export const heroAPI = {
  getAll: async () => {
    return apiCall('/hero');
  },
  create: async (data) => {
    return apiCall('/hero', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  update: async (id, data) => {
    return apiCall(`/hero/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },
  delete: async (id) => {
    return apiCall(`/hero/${id}`, {
      method: 'DELETE',
    });
  },
};

// Contact API
export const contactAPI = {
  submit: async (data) => {
    return apiCall('/contact', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  getAll: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiCall(`/contact${queryString ? `?${queryString}` : ''}`);
  },
  update: async (id, data) => {
    return apiCall(`/contact/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },
};

// Promotions API
export const promotionsAPI = {
  getAll: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiCall(`/promotions${queryString ? `?${queryString}` : ''}`);
  },
  getById: async (id) => {
    return apiCall(`/promotions/${id}`);
  },
  create: async (data) => {
    return apiCall('/promotions', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  update: async (id, data) => {
    return apiCall(`/promotions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },
  delete: async (id) => {
    return apiCall(`/promotions/${id}`, {
      method: 'DELETE',
    });
  },
};

// Events API
export const eventsAPI = {
  getAll: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiCall(`/events${queryString ? `?${queryString}` : ''}`);
  },
  getById: async (id) => {
    return apiCall(`/events/${id}`);
  },
  create: async (data) => {
    return apiCall('/events', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  update: async (id, data) => {
    return apiCall(`/events/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },
  delete: async (id) => {
    return apiCall(`/events/${id}`, {
      method: 'DELETE',
    });
  },
};

// Dashboard API
export const dashboardAPI = {
  getStats: async () => {
    return apiCall('/dashboard/stats');
  },
};

// Users API
export const usersAPI = {
  getAll: async () => {
    return apiCall('/users');
  },
  getById: async (id) => {
    return apiCall(`/users/${id}`);
  },
  create: async (data) => {
    return apiCall('/users', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  update: async (id, data) => {
    return apiCall(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },
  delete: async (id) => {
    return apiCall(`/users/${id}`, {
      method: 'DELETE',
    });
  },
};

// Notifications API
export const notificationsAPI = {
  getAll: async () => {
    return apiCall('/notifications');
  },
  markAsRead: async (id) => {
    return apiCall(`/notifications/${id}/read`, {
      method: 'PUT',
    });
  },
  markAllAsRead: async () => {
    return apiCall('/notifications/read-all', {
      method: 'PUT',
    });
  },
  delete: async (id) => {
    return apiCall(`/notifications/${id}`, {
      method: 'DELETE',
    });
  },
  create: async (data) => {
    return apiCall('/notifications', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
};

export default {
  auth: authAPI,
  blog: blogAPI,
  products: productsAPI,
  upload: uploadAPI,
  hero: heroAPI,
  contact: contactAPI,
  promotions: promotionsAPI,
  events: eventsAPI,
  dashboard: dashboardAPI,
  users: usersAPI,
  notifications: notificationsAPI,
};

