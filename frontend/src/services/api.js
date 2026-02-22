import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const patientService = {
  createPatient: (patient) => api.post('/patients', patient),
  getAllPatients: () => api.get('/patients'),
  getPatientById: (id) => api.get(`/patients/${id}`),
};

export const claimService = {
  createClaim: (claim) => api.post('/claims', claim),
  getAllClaims: () => api.get('/claims'),
  getClaimsByPatient: (patientId) => api.get(`/claims/patient/${patientId}`),
};

export const billService = {
  getAllBills: () => api.get('/bills'),
  getBillsByPatient: (patientId) => api.get(`/bills/patient/${patientId}`),
  getBillById: (id) => api.get(`/bills/${id}`),
};

export const paymentService = {
  processPayment: (payment) => api.post('/payments', payment),
};
