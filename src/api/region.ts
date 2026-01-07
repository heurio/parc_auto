import { api } from "./api";
//import { Communes } from "../types/communeType";
import { Regions } from "../types/regionType";

const BASE_URL = "regions";

export const getRegion = async (): Promise<Regions[]> => {
  const response = await api.get<Regions[]>(BASE_URL);
  return response.data;
};
export const getTop3Regions = async () => {
  const response = await api.get(`${BASE_URL}/top3`);
  return response.data; 
};

