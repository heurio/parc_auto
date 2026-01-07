import { api } from "./api";

const BASE_URL = "/carrosseries";

export const getCarrosserie = async () => {
  const response = await api.get(BASE_URL);
  return response.data;
};

export const createCarrosserie = async (nom: string) => {
  const response = await api.post(BASE_URL, { nom });
  return response.data;
};
