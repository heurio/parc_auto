import { api } from "./api";
import { Rapports } from "../types/rapportType";

const BASE_URL = "reports";

export const getRapport = async (): Promise<Rapports[]> => {
  const response = await api.get<Rapports[]>(BASE_URL);
  return response.data;
};
// export const downloadRapport = async (nomPdf:string) =>{
//     return api.get(`${BASE_URL}/download/${nomPdf}`);
// }
export const downloadRapport = async (nomPdf: string) => {
  // on indique à axios qu’on veut les données brutes (blob)
  return api.get(`${BASE_URL}/download/${nomPdf}`, {
    responseType: "blob",
  });
};
export const deleteRapport = async (id: number) => {
  console.log(id);
  return api.delete(`${BASE_URL}/${id}`);
};

export const generateRapportVehicules = async (annee: number, semestre: number) => {
  return api.get(`${BASE_URL}/instat?annee=${annee}&semestre=${semestre}`, {
    responseType: "blob", 
  });
};
//energie
export const generateRapportEnergie = async () => {
  return api.get(`${BASE_URL}/energie`, {
    responseType: "blob", 
  });
};
