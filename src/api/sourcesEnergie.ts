import { api } from "./api";

const BASE_URL = "/source_energies";

export const getSourcesEnergie = async () => {
  const response = await api.get(BASE_URL);
  return response.data;
};

export const createSourceEnergie = async (nom: string) => {
  const response = await api.post(BASE_URL, { nom });
  return response.data;
};
// 🔹 Nouvelle fonction pour récupérer les données du diagramme par année
export const getEnergieByYear = async (year: number) => {
  const response = await api.get(`${BASE_URL}/energy/${year}`);
  return response.data;
};

export const getTop3Energy = async () => {
  const response = await api.get("/source_energies/energy/top3");
  return response.data; 
  // Exemple retour : { "Diesel": 42, "Essence": 26, "Hybride": 10 }
};