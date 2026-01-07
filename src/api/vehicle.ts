import { api } from "./api";
import { NewVehicle } from "../types/vehicleType";
import { DashboardApiResponse } from "../types/DashboardApiResponse ";

const BASE_URL = `/vehicles`;

// Récupère le token depuis le localStorage
const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// GET Vehicles avec token
export const getVehicles = async (page: number, size: number, search?: string, energie?: string) => {
  const response = await api.get(`${BASE_URL}/page`, {
    params: { page, size, search, energie },
    headers: getAuthHeader(),
  });
  return response.data;
};
//get 8 vehicle
export const get8Vehicles = async()=>{
  const response = await api.get(`${BASE_URL}/8Vehicle`, {
    headers: getAuthHeader(),
  });
  return response.data;
}

// CREATE Vehicle avec token
export const creatVehicle = async (payload: NewVehicle) => {
  const response = await api.post(BASE_URL, payload, { headers: getAuthHeader() });
  return response.data;
};

// DELETE Vehicle avec token
export const deleteVehicle = async (id: number) => {
  return api.delete(`${BASE_URL}/${id}`, { headers: getAuthHeader() });
};

// UPDATE Vehicle avec token
export const updateVehicle = async (id: number, payload: NewVehicle) => {
  const response = await api.put(`${BASE_URL}/${id}`, payload, { headers: getAuthHeader() });
  return response.data;
};

export const fetchRecentLogs = async () => {
  const token = localStorage.getItem("token");
  const headers = token ? { Authorization: `Bearer ${token}` } : {};

  const response = await api.get(`${BASE_URL}/recent`, { headers });
  return response.data;
};


//pour le statistique dans la dasboard
///api/dashboard/stats
export const getDashboardStats = async (): Promise<DashboardApiResponse> => {
  const response = await api.get(`${BASE_URL}/dashboard/stats`);
  return response.data;
};