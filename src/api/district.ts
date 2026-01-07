import { api } from "./api";
//import { Communes } from "../types/communeType";
import { Districts } from "../types/districtType";

const BASE_URL = "districts";

export const getDistrict = async (): Promise<Districts[]> => {
  const response = await api.get<Districts[]>(BASE_URL);
  return response.data;
};

