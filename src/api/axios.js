import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api/", // backend base URL
});

// Her isteğe otomatik JWT token ekle
api.interceptors.request.use((config) => {
  // /auth/login veya /auth/register isteğinde token ekleme
  if (!config.url.includes("/auth/")) {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default api;
// Doctor Prescriptions
export const getDoctorPrescriptions = () => api.get("/doctor/prescriptions");
export const createDoctorPrescription = (data) => api.post("/doctor/prescriptions", data);
export const updateDoctorPrescription = (id, data) => api.put(`/doctor/prescriptions/${id}`, data);
export const deleteDoctorPrescription = (id) => api.delete(`/doctor/prescriptions/${id}`);

// Patient Prescriptions
export const getPatientPrescriptions = () => api.get("/patient/my-prescriptions");

// Doctor Medicines
//export const getDoctorMedicines = () => api.get("/doctor/medicines");
//export const createDoctorMedicine = (data) => api.post("/doctor/medicines", data);
//export const updateDoctorMedicine = (id, data) => api.put(`/doctor/medicines/${id}`, data);
//export const deleteDoctorMedicine = (id) => api.delete(`/doctor/medicines/${id}`);


//export const getCurrentUser = () => api.get("/user/me");
//export const updateCurrentUser = (data) => api.put("/user/me/update", data);

// Admin Users
//export const getAllUsers = () => api.get("/users");
//export const updateUser = (id, data) => api.put(`/users/${id}`, data);
//export const deleteUser = (id) => api.delete(`/users/${id}`);


