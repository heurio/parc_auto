import React, { useState, useEffect } from "react";
import { StatsCard } from './StatsCard';
import { VehicleChart } from './VehicleChart';
import { RecentActivity } from './RecentActivity';
import { Car, Users, Activity, FileText } from 'lucide-react';
import { useUserRole } from '../../api/user';
import { get8Vehicles } from '../../api/vehicle';
import { Vehicle } from "../../types/vehicleType";
import DataTable, { Column } from "../data/DataTable";
import { getDashboardStats } from "../../api/vehicle";
import { IconType } from "react-icons";

 export interface DashboardStat {
  title: string;
  value: number | string;
  change: string;
  changeType: string;
  icon: IconType;
  color: 'blue' | 'green' | 'orange' | 'purple' | 'red';
  comparisonLabel:string;
}

export const Dashboard: React.FC = () => {
 
  const role = useUserRole(); // récupère le rôle de l'utilisateur
  const [stats, setStats] = useState<DashboardStat[] | null>(null);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const calculateChange = (current: number, previous: number) => {
  // Cas où il n'y a pas de valeur précédente
  if (previous === 0) {
    return {
      value: current === 0 ? '0%' : '+100%',
      type: current > 0 ? 'positive' as const : 'neutral' as const,
    };
  }

  // Calcul du pourcentage réel
  let diff = ((current - previous) / previous) * 100;

  // Pour de très petits previous (< 5), limiter à +100% pour lisibilité
  if (previous < 5 && diff > 100) {
    diff = 100;
  }

  const rounded = diff.toFixed(1);

  return {
    value: `${diff >= 0 ? '+' : ''}${rounded}%`,
    type: diff > 0 ? 'positive' : diff < 0 ? 'negative' : 'neutral',
  };
};


useEffect(() => {
  const fetchStats = async () => {
    try {
      const data = await getDashboardStats();

      const vehicleChange = calculateChange(
        data.totalVehicles,
        data.totalVehiclesLastYear
      );

      const newVehicleChange = calculateChange(
        data.newVehiclesThisMonth,
        data.newVehiclesLastMonth
      );

      const reportChange = calculateChange(
        data.totalReportsThisMonth,
        data.totalReportsLastMonth
      );
      
      setStats([
        {
          title: 'Total Véhicules',
          value: data.totalVehicles,
          change: vehicleChange.value,
          changeType: vehicleChange.type,
          icon: Car,
          color: 'blue',
          comparisonLabel: 'vs année dernière', // petite phrase
        },
        {
          title: 'Nouveaux véhicules ce mois',
          value: data.newVehiclesThisMonth,
          change: newVehicleChange.value,
          changeType: newVehicleChange.type,
          icon: Activity,
          color: 'green',
          comparisonLabel: 'vs mois dernier',
        },
        {
          title: 'Utilisateurs Actifs',
          value: data.activeUsers,
          change: '—',
          changeType: 'neutral',
          icon: Users,
          color: 'green',
          comparisonLabel: '', // rien à comparer
        },
        {
          title: 'Rapports Générés',
          value: data.totalReportsThisMonth,
          change: reportChange.value,
          changeType: reportChange.type,
          icon: FileText,
          color: 'purple',
          comparisonLabel: 'vs mois dernier',
        },
      ]);
    } catch (error) {
      console.error("Erreur récupération stats", error);
    }
  };

  fetchStats();
}, []);

  // =====================
    // Fetch Vehicles
    // =====================
    useEffect(() => {
        const fetchVehicles = async () => {
          try {
            const data = await get8Vehicles(); // ton API
            // Si data est un tableau d’objets avec un champ type_energie
            setVehicles(data);
          } catch (err) {
            console.error("Erreur récupération énergies :", err);
          }
        };
    
        fetchVehicles();
      }, []);
    
  
    
  // =====================
    // Colonnes de la table
    // =====================
    const columns: Column<Vehicle>[] = [
      { 
        header: "Immatriculation & Lot",
        render: (row: Vehicle) => (
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-500" >{row.numeroImmatriculation || "-"}</span>
            <span className="text-sm text-gray-500">{row.lot?.type_lot || "-"}</span>
          </div>
        ),
      },
  
      { 
        header: "Véhicule & Carrosserie",
        render: (row: Vehicle) => (
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-600">{row.marque?.nom_marque || ""}</span>
            <span className="text-sm text-gray-500">{row.carrosserie?.nom_carrosserie || "-"}</span>
          </div>
        ),
      },
  
      { 
        header: "Genre & Énergie",
        render: (row: Vehicle) => (
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-600">{row.genre?.nom_genre || "-"}</span>
            <span className="text-sm text-gray-500">{row.sourceEnergie?.type_energie || "-"}</span>
          </div>
        ),
      },
  
      { 
        header: "Puissance", 
        accessor: "puissance",
        render: (row: Vehicle) => <span>{row.puissance ? `${row.puissance} CV` : ""}</span>,
      },
  
      { 
        header: "Poids & Charge & Poids Total", 
        render: (row: Vehicle) => (
          <div className="flex flex-col">
            <span>Poids: {row.poids ?? "-"} t, Charge: {row.chargeUtile ?? "-"} t</span>
            <span>Poids total: {row.poidsTotal ?? "-"} t</span>
          </div>
        ),
      },
  
      { header: "Nombre de places", accessor: "nbPlaces" },
  
      {
        header: "Commune & District",
        render: (row: Vehicle) => (
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-600">
              {row.commune?.nomCommune ?? "-"}
            </span>
            <span className="text-sm text-gray-500">
              {row.commune?.district?.nomDistrict ?? "-"}
            </span>
          </div>
        ),
      },
  
  
      {
        header: "Date d'enregistrement",
        render: (row: Vehicle) => {
          if (!row.dateEnregistrement) return '';
          const date = new Date(row.dateEnregistrement);
          const dateStr = new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' }).format(date);
          const timeStr = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', hour12: false }).format(date);
          return `${dateStr} à ${timeStr}`;
        },
      }
    ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Tableau de Bord</h1>
        <p className="text-gray-600 mt-2">
          Vue d'ensemble du système de gestion des véhicules - Province de Toliara
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats && stats.map((stat, index) => (
        <StatsCard key={index} {...stat} />
      ))}
      </div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <VehicleChart />
        {role?.toLowerCase() === "user" && 
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 ">
            <div className="border-t mt-10 justify-between"></div>
            <h3 className="text-xl font-semibold text-gray-900 mb-6 ml-6 mr-6 mt-10 ">
              Les trois (3) derniers Véhicules Enregistrés
            </h3>
            <div className="overflow-x-auto ml-6 mr-6 ">
              <DataTable<Vehicle> columns={columns} data={vehicles} />
            </div>
          </div>
        }
        {role?.toLowerCase() === "admin" && <RecentActivity />}
        {/* <RecentActivity /> */}
      </div>

      {/* Recent Vehicles */}
      {role?.toLowerCase() === "admin" && 
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Les trois (3) derniers Véhicules Enregistrés
        </h3>
        <div className="overflow-x-auto">
          <DataTable<Vehicle> columns={columns} data={vehicles} />
        </div>
      </div>}
    </div>
            
  );
};
