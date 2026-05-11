import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const propertyApi = {
  getAll: async () => {
    const response = await api.get('/properties');
    return response.data;
  },
  getById: async (id: string) => {
    const response = await api.get(`/properties/${id}`);
    return response.data;
  },
  create: async (data: any) => {
    const response = await api.post('/admin/properties', data);
    return response.data;
  },
  update: async (id: string, data: any) => {
    const response = await api.put(`/admin/properties/${id}`, data);
    return response.data;
  },
  delete: async (id: string) => {
    const response = await api.delete(`/admin/properties/${id}`);
    return response.data;
  },
};

export const blogApi = {
  getAll: async () => {
    const response = await api.get('/blogs');
    return response.data;
  },
  getById: async (id: string) => {
    const response = await api.get(`/blogs/${id}`);
    return response.data;
  },
  create: async (data: any) => {
    const response = await api.post('/admin/blogs', data);
    return response.data;
  },
  update: async (id: string, data: any) => {
    const response = await api.put(`/admin/blogs/${id}`, data);
    return response.data;
  },
  delete: async (id: string) => {
    const response = await api.delete(`/admin/blogs/${id}`);
    return response.data;
  },
};

export const settingsApi = {
  get: async () => {
    const response = await api.get('/settings');
    return response.data;
  },
  update: async (data: any) => {
    const response = await api.put('/admin/settings', data);
    return response.data;
  },
};

export const contactApi = {
  getAll: async () => {
    const response = await api.get('/admin/contacts');
    return response.data;
  },
  send: async (data: any) => {
    const response = await api.post('/contacts', data);
    return response.data;
  },
  updateStatus: async (id: string, status: string) => {
    const response = await api.patch(`/admin/contacts/${id}/status`, { status });
    return response.data;
  },
  delete: async (id: string) => {
    const response = await api.delete(`/admin/contacts/${id}`);
    return response.data;
  },
  reply: async (id: string, message: string) => {
    const response = await api.post(`/admin/contacts/${id}/reply`, { message });
    return response.data;
  }
};

export const uploadApi = {
  uploadImage: async (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    const response = await api.post('/admin/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};

export const rssApi = {
  getFeeds: async () => {
    const response = await api.get('/rss-feeds');
    return response.data;
  },
};

export default api;
