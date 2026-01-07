import { api } from "./api";

export const getPrediction = async (annee: string) => {
  const response = await api.get(`/predictions/${annee}`); // <-- /api ajouté
  console.log("Données reçues:", response.data); // vérifier si les données arrivent
  return response.data;
};
