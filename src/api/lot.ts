import { api } from "./api";

const BASE_URL = "/lots";

export const getLots = async () => {
  const response = await api.get(BASE_URL);
  return response.data;
};

export const createLot = async (nom: string) => {
  const response = await api.post(BASE_URL, { nom });
  return response.data;
};
