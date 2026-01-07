import React from 'react';
import {
  Home,
  Car,
  Building,
  Users,
  TrendingUp,
  FileText,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { MenuItem } from '../../App';

interface SidebarProps {
  activeMenu: MenuItem;
  setActiveMenu: (menu: MenuItem) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeMenu,
  setActiveMenu,
  isOpen,
  setIsOpen,
}) => {
  const menuItems = [
    { id: 'dashboard', icon: Home, label: 'Tableau de Bord', color: 'text-blue-600' },
    { id: 'vehicles', icon: Car, label: 'Véhicules', color: 'text-green-600' },
    { id: 'communes', icon: Building, label: 'Communes', color: 'text-indigo-600' },
    { id: 'users', icon: Users, label: 'Utilisateurs', color: 'text-purple-600' },
    { id: 'predictions', icon: TrendingUp, label: 'Prédictions', color: 'text-orange-600' },
    { id: 'reports', icon: FileText, label: 'Rapports', color: 'text-red-600' },
  ];

  return (
    <div className={`fixed left-0 top-0 h-full bg-white shadow-xl border-r border-gray-200 transition-all duration-300 z-40 ${
      isOpen ? 'w-64' : 'w-16'
    }`}>
      {/* Header */}
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        {isOpen && (
          <div>
            <img src="/logoInstat/logo_instat.jfif" alt="INSTAT Logo" className="w-30 h-20 mb-4 rounded-full border-2 border-white/40 " />
            {/* <p> Institut National de la Statistique (INSTAT) </p> */}
            <h1 className="text-xl font-bold text-gray-800">INSTAT Parc Auto</h1>
            <p className="text-xs text-gray-500">Province de Toliara Madagascar</p>
          </div>
        )}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
      </div>

      {/* Menu Items */}
      <nav className="p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeMenu === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveMenu(item.id as MenuItem)}
              className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-blue-50 border-l-4 border-blue-600 text-blue-700'
                  : 'hover:bg-gray-50 text-gray-600 hover:text-gray-800'
              }`}
            >
              <Icon
                size={20}
                className={isActive ? item.color : 'text-gray-500'}
              />
              {isOpen && (
                <span className="font-medium">{item.label}</span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      {isOpen && (
        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-3 rounded-lg text-sm">
            <p className="font-medium">Version 1.0</p>
            <p className="text-blue-100 text-xs">Système de gestion</p>
          </div>
        </div>
      )}
    </div>
  );
};