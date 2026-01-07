import { api } from "./api";

const BASE_URL = "/marques";

export const getMarques = async () => {
  const response = await api.get(BASE_URL);
  return response.data;
};

export const createMarque = async (nom: string) => {
  const response = await api.post(BASE_URL, { nom });
  return response.data;
};
export const getTop3Marque = async () => {
  const response = await api.get(`${BASE_URL}/top3`);
  return response.data; 
};