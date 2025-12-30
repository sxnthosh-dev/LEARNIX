const API_BASE_URL = 'http://localhost:5002/api';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.isRefreshing = false;
  }

  // ======================
  // Helpers
  // ======================

  getAuthHeaders() {
    const token = localStorage.getItem('accessToken');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  async safeJson(response) {
    try {
      return await response.json();
    } catch {
      return null;
    }
  }

  // ======================
  // Token Refresh
  // ======================

  async refreshAccessToken() {
    if (this.isRefreshing) {
      throw new Error('Token refresh in progress');
    }

    this.isRefreshing = true;

    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) {
      this.logout();
      throw new Error('No refresh token');
    }

    try {
      const response = await fetch(`${this.baseURL}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken }),
      });

      const data = await this.safeJson(response);

      if (!response.ok) {
        throw new Error(data?.message || 'Refresh token expired');
      }

      const { accessToken, refreshToken: newRefreshToken } = data.data.tokens;

      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', newRefreshToken);

      return accessToken;
    } finally {
      this.isRefreshing = false;
    }
  }

  // ======================
  // Core Request Handler
  // ======================

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;

    const config = {
      method: options.method || 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeaders(),
        ...options.headers,
      },
      body: options.body,
    };

    try {
      const response = await fetch(url, config);
      const data = await this.safeJson(response);

      if (!response.ok) {
        // Access token expired
        if (response.status === 401 && data?.message?.toLowerCase().includes('token')) {
          try {
            const newToken = await this.refreshAccessToken();
            config.headers.Authorization = `Bearer ${newToken}`;

            const retryResponse = await fetch(url, config);
            const retryData = await this.safeJson(retryResponse);

            if (!retryResponse.ok) {
              throw new Error(retryData?.message || 'Request failed');
            }

            return retryData;
          } catch {
            this.logout();
            throw new Error('Session expired. Please login again.');
          }
        }

        throw new Error(data?.message || 'API request failed');
      }

      return data;
    } catch (error) {
      console.error('API request failed:', error.message);
      throw new Error(
        error.message || 'Backend not reachable. Is the server running?'
      );
    }
  }

  // ======================
  // Auth APIs
  // ======================

  login(credentials) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  getProfile() {
    return this.request('/auth/profile');
  }

  logout() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    window.location.href = '/login';
  }

  // ======================
  // Course APIs
  // ======================

  getCourses(filters = {}) {
    const query = new URLSearchParams(filters).toString();
    return this.request(query ? `/courses?${query}` : '/courses');
  }

  getCourse(id) {
    return this.request(`/courses/${id}`);
  }

  createCourse(courseData) {
    return this.request('/courses', {
      method: 'POST',
      body: JSON.stringify(courseData),
    });
  }

  updateCourse(id, courseData) {
    return this.request(`/courses/${id}`, {
      method: 'PUT',
      body: JSON.stringify(courseData),
    });
  }

  deleteCourse(id) {
    return this.request(`/courses/${id}`, {
      method: 'DELETE',
    });
  }

  // ======================
  // User APIs
  // ======================

  getUsers() {
    return this.request('/users');
  }

  getUser(id) {
    return this.request(`/users/${id}`);
  }

  updateUser(id, userData) {
    return this.request(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }
}

export default new ApiService();
