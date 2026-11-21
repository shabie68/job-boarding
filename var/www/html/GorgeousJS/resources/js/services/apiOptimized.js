import axios from 'axios';

class ApiOptimized {
  constructor() {
    this.client = axios.create({
      baseURL: 'http://127.0.0.1:8000',
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    // Request interceptor for adding auth token and logging
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        
        // Log API calls for debugging (in production, use proper logging)
        if (process.env.NODE_ENV === 'development') {
          console.log(`API Request: ${config.method.toUpperCase()} ${config.url}`, config.params || config.data);
        }
        
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor for error handling and caching
    this.client.interceptors.response.use(
      (response) => {
        // Cache successful responses
        if (response.config.method === 'get' && response.status === 200) {
          this.cacheResponse(response.config.url, response.data);
        }
        
        return response.data;
      },
      (error) => {
        // Handle different error types
        if (error.response) {
          // Server responded with error status
          console.error('API Error:', error.response.status, error.response.data);
          
          switch (error.response.status) {
            case 401:
              // Unauthorized - clear token and redirect to login
              localStorage.removeItem('token');
              window.location.href = '/login';
              break;
            case 403:
              console.error('Access forbidden');
              break;
            case 404:
              console.error('Resource not found');
              break;
            case 500:
              console.error('Server error');
              break;
            default:
              console.error('API Error:', error.response.data);
          }
        } else if (error.request) {
          // Request made but no response received
          console.error('Network error:', error.message);
          
          // Try to serve from cache for GET requests
          if (error.config.method === 'get') {
            const cachedData = this.getCachedResponse(error.config.url);
            if (cachedData) {
              console.log('Serving cached response for:', error.config.url);
              return cachedData;
            }
          }
        } else {
          // Error in request setup
          console.error('Request error:', error.message);
        }
        
        return Promise.reject(error);
      }
    );

    this.cache = new Map();
    this.cacheTimeout = 5 * 60 * 1000; // 5 minutes cache
  }

  // Cache management
  cacheResponse(url, data) {
    this.cache.set(url, {
      data,
      timestamp: Date.now(),
    });
    
    // Set timeout to remove cached data
    setTimeout(() => {
      this.cache.delete(url);
    }, this.cacheTimeout);
  }

  getCachedResponse(url) {
    const cached = this.cache.get(url);
    if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
      return cached.data;
    }
    return null;
  }

  clearCache() {
    this.cache.clear();
  }

  // CRUD operations with caching
  async get(url, config = {}) {
    // Check cache first
    const cachedData = this.getCachedResponse(url);
    if (cachedData && !config.forceRefresh) {
      return cachedData;
    }
    
    return this.client.get(url, config);
  }

  async post(url, data = {}, config = {}) {
    return this.client.post(url, data, config);
  }

  async put(url, data = {}, config = {}) {
    return this.client.put(url, data, config);
  }

  async patch(url, data = {}, config = {}) {
    return this.client.patch(url, data, config);
  }

  async delete(url, config = {}) {
    return this.client.delete(url, config);
  }

  // Specific methods for job board operations
  async getJobs(params = {}) {
    return this.get('/api/show-jobs', { params });
  }

  async getCompanies(params = {}) {
    return this.get('/api/company/show-companies', { params });
  }

  async applyToJob(jobId, data) {
    return this.post(`/api/apply/candidate/${data.user_id}/job/${jobId}`, data);
  }

  async sendMessage(recipientId, message) {
    return this.post('/api/send-message/', { id: recipientId, message });
  }

  async getSubmissions() {
    return this.get('/api/get-submissions');
  }

  async saveProfile(data) {
    return this.put('/api/save-profile/', data);
  }

  // Bulk operations with error handling
  async bulkRequest(requests) {
    const results = [];
    const errors = [];
    
    for (const request of requests) {
      try {
        const result = await this.client.request(request);
        results.push({ ...request, result });
      } catch (error) {
        errors.push({ ...request, error });
      }
    }
    
    return { results, errors };
  }

  // Pagination helper
  async getPaginated(url, page = 1, perPage = 10, params = {}) {
    return this.get(url, {
      params: {
        page,
        per_page: perPage,
        ...params,
      },
    });
  }

  // Upload file with progress tracking
  async uploadFile(url, file, onProgress) {
    const formData = new FormData();
    formData.append('file', file);
    
    return this.client.post(url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        if (onProgress) {
          const progress = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          onProgress(progress);
        }
      },
    });
  }
}

// Singleton instance
export const apiClient = new ApiOptimized();
export default apiClient;