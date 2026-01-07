// import axios from "axios";
// import Swal from "sweetalert2";

// // 🕒 Durée maximale d'inactivité (en millisecondes)
// const INACTIVITY_LIMIT = 15 * 60 * 1000; // 15 minute pour test
// const WARNING_TIME = 30 * 1000; // 30 secondes avant la déconnexion

// let warningTimeout: number | null = null;
// let logoutTimeout: number | null = null;

// // 🔁 Met à jour l’activité utilisateur
// const updateActivity = () => {
//   resetTimeouts();
// };

// // 🚨 Déconnexion de l’utilisateur
// const logoutUser = () => {
//   localStorage.removeItem("token");
//   Swal.fire({
//     icon: "warning",
//     title: "Session expirée",
//     text: "Votre session a expiré après inactivité.",
//     confirmButtonText: "Se reconnecter",
//     confirmButtonColor: "#3085d6",
//   }).then(() => {
//     window.location.href = "/login";
//   });
// };

// // ⚠️ Affiche l’alerte avant déconnexion avec compte à rebours
// const showInactivityWarning = () => {
//   let timeLeft = 30; // 30 secondes
//   let timerInterval: number;

//   Swal.fire({
//     title: "Inactivité détectée",
//     html: `Vous serez déconnecté dans <b>${timeLeft}</b> secondes si aucune action n’est détectée.`,
//     icon: "info",
//     showCancelButton: true,
//     confirmButtonText: "Rester connecté",
//     cancelButtonText: "Se déconnecter",
//     confirmButtonColor: "#4CAF50",
//     cancelButtonColor: "#d33",
//     allowOutsideClick: false,
//     didOpen: () => {
//       const b = Swal.getHtmlContainer()?.querySelector("b");
//       timerInterval = window.setInterval(() => {
//         timeLeft -= 1;
//         if (b) b.textContent = timeLeft.toString();
//       }, 1000);
//     },
//     willClose: () => {
//       clearInterval(timerInterval);
//     },
//   }).then((result) => {
//     if (result.isConfirmed) {
//       updateActivity(); // remet le timer à zéro
//       Swal.fire({
//         icon: "success",
//         title: "Session prolongée ✅",
//         timer: 1500,
//         showConfirmButton: false,
//       });
//     } else {
//       logoutUser();
//     }
//   });
// };

// // ⏱️ Réinitialise les timers
// const resetTimeouts = () => {
//   if (warningTimeout) clearTimeout(warningTimeout);
//   if (logoutTimeout) clearTimeout(logoutTimeout);

//   const timeUntilWarning = INACTIVITY_LIMIT - WARNING_TIME;

//   warningTimeout = window.setTimeout(showInactivityWarning, timeUntilWarning);
//   logoutTimeout = window.setTimeout(logoutUser, INACTIVITY_LIMIT);
// };

// // 🎯 Écoute les événements d’activité utilisateur
// ["click", "mousemove", "keydown", "scroll", "touchstart"].forEach((event) => {
//   window.addEventListener(event, updateActivity);
// });

// // Initialise les timers
// resetTimeouts();

// // 🧱 Création de l’instance Axios
// export const api = axios.create({
//   baseURL: "http://localhost:8080/api",
// });

// // 🚀 Intercepteur pour ajouter le token automatiquement
// api.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem("token");
//     if (token) config.headers.Authorization = `Bearer ${token}`;
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// // 🚨 Intercepteur pour gérer les erreurs (token expiré ou refusé)
// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response && (error.response.status === 401 || error.response.status === 403)) {
//       logoutUser();
//     }
//     return Promise.reject(error);
//   }
// );

import axios from "axios";
import Swal from "sweetalert2";

// 🕒 Durée maximale d'inactivité (en millisecondes)
const INACTIVITY_LIMIT = 15 * 60 * 1000; // 15 minutes
const WARNING_TIME = 30 * 1000; // 30 secondes avant la déconnexion

let warningTimeout: number | null = null;
let logoutTimeout: number | null = null;

// 🔁 Met à jour l’activité utilisateur
const updateActivity = () => {
  resetTimeouts();
};

// 🚨 Déconnexion de l’utilisateur
export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  Swal.fire({
    icon: "warning",
    title: "Session expirée",
    text: "Votre session a expiré après inactivité.",
    confirmButtonText: "Se reconnecter",
    confirmButtonColor: "#3085d6",
  }).then(() => {
    window.location.href = "/login";
  });
};

// ⚠️ Affiche l’alerte avant déconnexion avec compte à rebours
const showInactivityWarning = () => {
  let timeLeft = 30; // 30 secondes
  let timerInterval: number;

  Swal.fire({
    title: "Inactivité détectée",
    html: `Vous serez déconnecté dans <b>${timeLeft}</b> secondes si aucune action n’est détectée.`,
    icon: "info",
    showCancelButton: true,
    confirmButtonText: "Rester connecté",
    cancelButtonText: "Se déconnecter",
    confirmButtonColor: "#4CAF50",
    cancelButtonColor: "#d33",
    allowOutsideClick: false,
    didOpen: () => {
      const b = Swal.getHtmlContainer()?.querySelector("b");
      timerInterval = window.setInterval(() => {
        timeLeft -= 1;
        if (b) b.textContent = timeLeft.toString();
      }, 1000);
    },
    willClose: () => {
      clearInterval(timerInterval);
    },
  }).then((result) => {
    if (result.isConfirmed) {
      updateActivity(); // remet le timer à zéro
      Swal.fire({
        icon: "success",
        title: "Session prolongée ✅",
        timer: 1500,
        showConfirmButton: false,
      });
    } else {
      logoutUser();
    }
  });
};

// ⏱️ Réinitialise les timers
const resetTimeouts = () => {
  if (warningTimeout) clearTimeout(warningTimeout);
  if (logoutTimeout) clearTimeout(logoutTimeout);

  const timeUntilWarning = INACTIVITY_LIMIT - WARNING_TIME;

  warningTimeout = window.setTimeout(showInactivityWarning, timeUntilWarning);
  logoutTimeout = window.setTimeout(logoutUser, INACTIVITY_LIMIT);
};

// ⚡ Initialise les timers seulement si l'utilisateur est connecté
export const initInactivityTimers = () => {
  const token = localStorage.getItem("token");
  if (!token) return; // pas connecté → pas de timers

  resetTimeouts();

  // 🎯 Écoute les événements d’activité utilisateur
  ["click", "mousemove", "keydown", "scroll", "touchstart"].forEach((event) => {
    window.addEventListener(event, updateActivity);
  });
};

// 🧱 Création de l’instance Axios
export const api = axios.create({
  baseURL: "http://localhost:8080/api",
});

// 🚀 Intercepteur pour ajouter le token automatiquement
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// 🚨 Intercepteur pour gérer les erreurs (token expiré ou refusé)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      logoutUser();
    }
    return Promise.reject(error);
  }
);
