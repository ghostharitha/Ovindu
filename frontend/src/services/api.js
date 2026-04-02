import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};

// Doctor APIs
export const doctorAPI = {
  searchDoctors: (params) => api.get('/doctors/search', { params }),
  getDoctorById: (id) => api.get(`/doctors/${id}`),
};

// Appointment APIs
export const appointmentAPI = {
  bookAppointment: (data) => api.post('/appointments/book', data),
  getMyAppointments: () => api.get('/appointments/my-appointments'),
  rescheduleAppointment: (id, newDateTime) => 
    api.put(`/appointments/${id}/reschedule`, null, { params: { newDateTime } }),
  cancelAppointment: (id) => api.delete(`/appointments/${id}/cancel`),
};

export default api;
