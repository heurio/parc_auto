// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import Swal from "sweetalert2";
// import { Users } from "../../types/userType";
// import "./LoginCss.css"; // ✅ on importe le CSS

// export const Login: React.FC<{ onLoginSuccess?: (user: Users) => void }> = ({ onLoginSuccess }) => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [username, setUsername] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [error, setError] = useState("");
//   const [isFlipped, setIsFlipped] = useState(false);

//   const navigate = useNavigate();

//   const handleLogin = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       const response = await axios.post("http://localhost:8080/api/auth/login", { email, password });
      // const { token, user } = response.data;
      // localStorage.setItem("token", token);
      // localStorage.setItem("user", JSON.stringify(user));
//       if (onLoginSuccess) onLoginSuccess(user);

//       Swal.fire({ icon: "success", title: "Connexion réussie", text: `Bienvenue ${user.username} !`, timer: 1500, showConfirmButton: false });
//       navigate("/");
//     } catch {
//       setError("Nom d’utilisateur ou mot de passe incorrect");
//     }
//   };

//   const handleRegister = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (password !== confirmPassword) return setError("Les mots de passe ne correspondent pas");
//     try {
//       await axios.post("http://localhost:8080/api/auth/register", { username, email, password });
//       Swal.fire({ icon: "success", title: "Compte créé !", text: "Vous pouvez maintenant vous connecter", timer: 1500, showConfirmButton: false });
//       setIsFlipped(false);
//     } catch {
//       setError("Erreur lors de la création du compte");
//     }
//   };

//   return (
//     <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200">
//       <div className="absolute top-8 left-8 flex items-center space-x-3">
//         <img src="/logoInstat/logo_instat.jfif" alt="INSTAT Logo" className="w-30 h-20 mb-4 rounded-full border-2 border-white/40 shadow-md" />
//         <div>
//           <h2 className="text-xl font-bold text-blue-800">INSTAT – Atsimo Andrefana</h2>
//           <p className="text-sm text-gray-600">Institut National de la Statistique</p>
//         </div>
//       </div>

//       {/* --- FLIP CONTAINER --- */}
//       <div className="flip-container w-[400px]" >
//         <div className={`flip-card ${isFlipped ? "flipped" : ""}`}>
//           {/* --- FRONT LOGIN --- */}
//           <div className="flip-card-front bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-blue-200">
//             <h1 className="text-3xl font-bold text-center text-blue-800 mb-6">🔐 Connexion</h1>
//             <form onSubmit={handleLogin} className="space-y-4">
//               <div>
//                 <label className="block text-sm text-gray-700 mb-1">Email</label>
//                 <input type="email" placeholder="exemple@instat.mg" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
//               </div>
//               <div>
//                 <label className="block text-sm text-gray-700 mb-1">Mot de passe</label>
//                 <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
//               </div>
//               {error && <p className="text-red-600 text-sm text-center">{error}</p>}
//               <button type="submit" className="w-full bg-blue-700 text-white font-semibold p-3 rounded-md hover:bg-blue-800 transition duration-200">Se connecter</button>
//               <p className="text-center text-sm mt-4">
//                 Pas de compte ?{" "}
//                 <button type="button" className="text-blue-600 font-semibold hover:underline" onClick={() => { setError(""); setIsFlipped(true); }}>
//                   Créer un compte
//                 </button>
//               </p>
//             </form>
//           </div>

//           {/* --- BACK REGISTER --- */}
//           <div className="flip-card-back bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-blue-200">
//             <h1 className="text-3xl font-bold text-center text-blue-800 mb-6">✨ Créer un compte</h1>
//             <form onSubmit={handleRegister} className="space-y-4">
//               <div>
//                 <label className="block text-sm text-gray-700 mb-1">Nom d’utilisateur</label>
//                 <input
//                   type="text"
//                   placeholder="Votre nom"
//                   value={username}
//                   onChange={(e) => setUsername(e.target.value)}
//                   className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm text-gray-700 mb-1">Email</label>
//                 <input
//                   type="email"
//                   placeholder="exemple@instat.mg"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                 />
//               </div>

//               {/* --- MOT DE PASSE ET CONFIRMATION COTE A COTE --- */}
//               <div className="flex gap-4">
//                 <div className="flex-1">
//                   <label className="block text-sm text-gray-700 mb-1">Mot de passe</label>
//                   <input
//                     type="password"
//                     placeholder="••••••••"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//                 <div className="flex-1">
//                   <label className="block text-sm text-gray-700 mb-1">Confirmer mot de passe</label>
//                   <input
//                     type="password"
//                     placeholder="••••••••"
//                     value={confirmPassword}
//                     onChange={(e) => setConfirmPassword(e.target.value)}
//                     className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>

//               {error && <p className="text-red-600 text-sm text-center">{error}</p>}

//               <button
//                 type="submit"
//                 className="w-full bg-green-600 text-white font-semibold p-3 rounded-md hover:bg-green-700 transition duration-200"
//               >
//                 Créer le compte
//               </button>

//               <p className="text-center text-sm mt-4">
//                 Déjà un compte ?{" "}
//                 <button
//                   type="button"
//                   className="text-blue-600 font-semibold hover:underline"
//                   onClick={() => { setError(""); setIsFlipped(false); }}
//                 >
//                   Se connecter
//                 </button>
//               </p>
//             </form>

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { Users } from "../../types/userType";
import { loginUser, registerUser } from "../../api/user";
import "./LoginCss.css";

export const Login: React.FC<{ onLoginSuccess?: (user: Users) => void }> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isFlipped, setIsFlipped] = useState(false);
  const navigate = useNavigate();
  
  // connexion
  const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    const { token, user } = await loginUser(email, password); // 🔹 récupère token + user

    // ✅ On sauvegarde les données dans le localStorage
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    if (onLoginSuccess) onLoginSuccess(user);

    Swal.fire({
      icon: "success",
      title: "Connexion réussie",
      text: `Bienvenue ${user.username} !`,
      timer: 1500,
      showConfirmButton: false,
    });

    navigate("/");
  } catch {
    setError("Nom d’utilisateur ou mot de passe incorrect");
  }
};


  // ✅ Inscription
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }
    try {
      await registerUser({ username, email, password });
      Swal.fire({
        icon: "success",
        title: "Compte créé !",
        text: "Vous pouvez maintenant vous connecter",
        timer: 1500,
        showConfirmButton: false,
      });
      setIsFlipped(false);
      setError("");
    } catch {
      setError("Erreur lors de la création du compte");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200">
      <div className="absolute top-8 left-8 flex items-center space-x-3">
        <img src="/logoInstat/logo_instat.jfif" alt="INSTAT Logo" className="w-30 h-20 mb-4 rounded-full border-2 border-white/40 shadow-md" />
        <div>
          <h2 className="text-xl font-bold text-blue-800">INSTAT – Atsimo Andrefana</h2>
          <p className="text-sm text-gray-600">Institut National de la Statistique</p>
        </div>
      </div>

      <div className="flip-container w-[400px]">
        <div className={`flip-card ${isFlipped ? "flipped" : ""}`}>

          {/* --- Connexion --- */}
          <div className="flip-card-front bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-blue-200">
            <h1 className="text-3xl font-bold text-center text-blue-800 mb-6">🔐 Connexion</h1>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Email</label>
                <input type="email" placeholder="exemple@instat.mg" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">Mot de passe</label>
                <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500" />
              </div>
              {error && <p className="text-red-600 text-sm text-center">{error}</p>}
              <button type="submit" className="w-full bg-blue-700 text-white font-semibold p-3 rounded-md hover:bg-blue-800 transition duration-200">
                Se connecter
              </button>
              <p className="text-center text-sm mt-4">
                Pas de compte ?{" "}
                <button type="button" className="text-blue-600 font-semibold hover:underline" onClick={() => { setError(""); setIsFlipped(true); }}>
                  Créer un compte
                </button>
              </p>
            </form>
          </div>

          {/* --- Inscription --- */}
          <div className="flip-card-back bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-blue-200">
            <h1 className="text-3xl font-bold text-center text-blue-800 mb-6">✨ Créer un compte</h1>
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Nom d’utilisateur</label>
                <input type="text" placeholder="Votre nom" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">Email</label>
                <input type="email" placeholder="exemple@instat.mg" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500" />
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm text-gray-700 mb-1">Mot de passe</label>
                  <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500" />
                </div>
                <div className="flex-1">
                  <label className="block text-sm text-gray-700 mb-1">Confirmer mot de passe</label>
                  <input type="password" placeholder="••••••••" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
              {error && <p className="text-red-600 text-sm text-center">{error}</p>}
              <button type="submit" className="w-full bg-green-600 text-white font-semibold p-3 rounded-md hover:bg-green-700 transition duration-200">
                Créer le compte
              </button>
              <p className="text-center text-sm mt-4">
                Déjà un compte ?{" "}
                <button type="button" className="text-blue-600 font-semibold hover:underline" onClick={() => { setError(""); setIsFlipped(false); }}>
                  Se connecter
                </button>
              </p>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};
