import api from './api';

export const authService = {
  register: async (email, password, name, phone) => {
    const { data } = await api.post('/auth/register', { email, password, name, phone });
    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
  },

  login: async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getProfile: async () => {
    const { data } = await api.get('/auth/profile');
    return data;
  },

  updateProfile: async (updates) => {
    const { data } = await api.put('/auth/profile', updates);
    return data;
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  getToken: () => localStorage.getItem('token'),

  isAuthenticated: () => !!localStorage.getItem('token'),
};

export const jobService = {
  getJobs: async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.state) params.append('state', filters.state);
    if (filters.job_type) params.append('job_type', filters.job_type);
    if (filters.department) params.append('department', filters.department);
    if (filters.qualification) params.append('qualification', filters.qualification);
    if (filters.job_status) params.append('job_status', filters.job_status);
    if (filters.search) params.append('search', filters.search);
    if (filters.page) params.append('page', filters.page);
    if (filters.limit) params.append('limit', filters.limit);

    const { data } = await api.get(`/jobs?${params.toString()}`);
    return data;
  },

  getJobById: async (jobId) => {
    const { data } = await api.get(`/jobs/${jobId}`);
    return data;
  },

  getJobStats: async () => {
    const { data } = await api.get('/jobs/stats');
    return data;
  },

  createJob: async (jobData) => {
    const { data } = await api.post('/jobs', jobData);
    return data;
  },

  updateJob: async (jobId, updates) => {
    const { data } = await api.put(`/jobs/${jobId}`, updates);
    return data;
  },

  deleteJob: async (jobId) => {
    const { data } = await api.delete(`/jobs/${jobId}`);
    return data;
  },
};

export const applicationService = {
  applyForJob: async (jobId) => {
    const { data } = await api.post('/applications', { job_id: jobId });
    return data;
  },

  getMyApplications: async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.page) params.append('page', filters.page);
    if (filters.limit) params.append('limit', filters.limit);

    const { data } = await api.get(`/applications?${params.toString()}`);
    return data;
  },

  updateApplicationStatus: async (applicationId, updates) => {
    const { data } = await api.put(`/applications/${applicationId}`, updates);
    return data;
  },

  deleteApplication: async (applicationId) => {
    const { data } = await api.delete(`/applications/${applicationId}`);
    return data;
  },
};

export const favoriteService = {
  addFavorite: async (jobId) => {
    const { data } = await api.post('/favorites', { job_id: jobId });
    return data;
  },

  getMyFavorites: async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.page) params.append('page', filters.page);
    if (filters.limit) params.append('limit', filters.limit);

    const { data } = await api.get(`/favorites?${params.toString()}`);
    return data;
  },

  removeFavorite: async (jobId) => {
    const { data } = await api.delete(`/favorites/${jobId}`);
    return data;
  },
};
