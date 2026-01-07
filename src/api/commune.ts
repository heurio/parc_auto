import { api } from "./api";
import { Communes } from "../types/communeType";

const BASE_URL = "communes";

export const getCommunes = async (): Promise<Communes[]> => {
  const response = await api.get<Communes[]>(BASE_URL);
  return response.data;
};
export const getCommune = async (page: number, size: number, search?: string, district?:string,  region?: string) => {
  const response = await api.get(`${BASE_URL}/page`, {
    params: { page, size, search,district, region }
  });
  return response.data;
};
export const deleteCommune = async (id: number) => {
  return api.delete(`${BASE_URL}/${id}`);
};

// export const getCommunes = async () => {
//   const response = await api.get(BASE_URL);
//   // Retourner les données brutes pour le mapping côté formulaire
//   return response.data;
// };

// Créer une nouvelle commune
export const createCommune = async (nom_commune: string) => {
  const response = await api.post(BASE_URL, { nom_commune });
  return response.data;
};
