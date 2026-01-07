// src/api/userApi.ts
import { useEffect, useState } from 'react';
import { loginApi } from "./login";
import { Users } from "../types/userType";
import { api,initInactivityTimers } from "./api";

const BASE_URL = "user";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const getUsers = async (): Promise<Users[]> => {
  const response = await api.get<Users[]>(BASE_URL, { headers: getAuthHeader() });
  return response.data;
};

// 🔐 Login utilisateur
// export const loginUser = async (email: string, password: string) => {
//   console.log({ email, password })
//   const response = await loginApi.post("/auth/login", { email, password });
//   return response.data; // contient { token, user }
// };

export const loginUser = async (email: string, password: string) => {
  const response = await loginApi.post("/auth/login", { email, password });
  const data = response.data;

  // ⭐ Stocker le token
  if (data.token) {
    localStorage.setItem("token", data.token);
  }

  // ⭐ Stocker aussi les infos user
  if (data.user) {
    localStorage.setItem("user", JSON.stringify(data.user));
  }
  initInactivityTimers();

  return data;
};

// export const loginUser = async (email: string, password: string) => {
//   try {
//     const response = await api.post("/auth/login", { email, password });
//     const data = response.data;

//     // ⭐ Stocker le token dans sessionStorage pour un onglet
//     if (data.token) localStorage.setItem("token", data.token);

//     // ⭐ Stocker aussi les infos user
//     if (data.user) localStorage.setItem("user", JSON.stringify(data.user));

//     // ✅ Lance les timers seulement après connexion
//     initInactivityTimers();

//     return data;
//   } catch (error: any) {
//     if (error.response && error.response.data && error.response.data.message) {
//       throw new Error(error.response.data.message);
//     }
//     throw new Error("Erreur lors de la connexion. Veuillez réessayer.");
//   }
// };


export const useUserRole = () => {
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const userStr = localStorage.getItem("user");

    if (userStr) {
      const user = JSON.parse(userStr);
      setRole(user.role); // 🎯 directement ici !
    } else {
      setRole(null);
    }
  }, []);

  return role;
};


// ✨ Register utilisateur
export const registerUser = async (payload: { username: string; email: string; password: string }) => {
  console.log(payload);
  const response = await loginApi.post(BASE_URL, payload);
  return response.data;
};

export const deleteUser = async (id: number) => {
  console.log(id);
  return api.delete(`${BASE_URL}/${id}`);
};