// import { useState } from 'react';
// import { Sidebar } from './components/navigation/Sidebar';
// import { Header } from './components/navigation/Header';
// import { Dashboard } from './components/dashboard/Dashboard';
// import { VehicleList } from './components/ui/VehicleList';
// import { CommuneList } from './components/ui/CommuneList';
// import { UserManagement } from './components/ui/UserManagement';
// import { Predictions } from './components/dashboard/Predictions';
// import { Reports } from './components/ui/Reports';

// export type MenuItem = 'dashboard' | 'vehicles' | 'users' | 'predictions' | 'reports' |'communes';

// function App() {
//   const [activeMenu, setActiveMenu] = useState<MenuItem>('dashboard');
//   const [isSidebarOpen, setIsSidebarOpen] = useState(true);

//   const renderContent = () => {
//     switch (activeMenu) {
//       case 'dashboard':
//         return <Dashboard />;
//       case 'vehicles':
//         return <VehicleList />;
//       case 'communes':
//       return <CommuneList />;
//       case 'users':
//         return <UserManagement />;
//       case 'predictions':
//         return <Predictions />;
//       case 'reports':
//         return <Reports />;
//       default:
//         return <Dashboard />;
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex">
//       <Sidebar
//         activeMenu={activeMenu}
//         setActiveMenu={setActiveMenu}
//         isOpen={isSidebarOpen}
//         setIsOpen={setIsSidebarOpen}
//       />
      
//       <div className={`flex-1 flex flex-col transition-all duration-300 ${
//         isSidebarOpen ? 'ml-64' : 'ml-16'
//       }`}>
//         <Header
//           isSidebarOpen={isSidebarOpen}
//           setIsSidebarOpen={setIsSidebarOpen}
//         />
        
//         <main className="flex-1 p-6">
//           {renderContent()}
//         </main>
//       </div>
//     </div>
//   );
// }

// export default App;



import { useState, useEffect } from "react";
import { Sidebar } from "./components/navigation/Sidebar";
import { Header } from "./components/navigation/Header";
import { Dashboard } from "./components/dashboard/Dashboard";
import { VehicleList } from "./components/ui/VehicleList";
import { CommuneList } from "./components/ui/CommuneList";
import { UserManagement } from "./components/ui/UserManagement";
import { Predictions } from "./components/dashboard/Predictions";
import { Reports } from "./components/ui/Reports";
import { Login } from "./components/auth/Login";

export type MenuItem = "dashboard" | "vehicles" | "users" | "predictions" | "reports" | "communes";

function App() {
  const [activeMenu, setActiveMenu] = useState<MenuItem>("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setIsLoggedIn(true);
  }, []);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
  };

  const renderContent = () => {
    switch (activeMenu) {
      case "dashboard":
        return <Dashboard />;
      case "vehicles":
        return <VehicleList />;
      case "communes":
        return <CommuneList />;
      case "users":
        return <UserManagement />;
      case "predictions":
        return <Predictions />;
      case "reports":
        return <Reports />;
      default:
        return <Dashboard />;
    }
  };

  if (!isLoggedIn) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar
        activeMenu={activeMenu}
        setActiveMenu={setActiveMenu}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen ? "ml-64" : "ml-16"}`}>
        <Header
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
          onLogout={handleLogout} // <-- passage de la fonction logout
        />

        <main className="flex-1 p-6">{renderContent()}</main>
      </div>
    </div>
  );
}

export default App;
