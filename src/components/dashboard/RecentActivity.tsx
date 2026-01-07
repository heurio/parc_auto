import React, { useEffect, useState } from 'react';
import { Activity, Clock, User, Car, FileText } from 'lucide-react';
import { IconType } from 'react-icons';
import { fetchRecentLogs } from '../../api/vehicle';

interface ActivityItem {
  id: number;
  tableName: string;
  action: string;
  details: string;
  userName: string;
  time: string;
}

export const RecentActivity: React.FC = () => {
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Typage correct pour les icônes
  const iconMap: Record<string, IconType> = {
    vehicles: Car,
    users: User,
    rapports: FileText,
    default: Activity,
  };

  const colorMap: Record<string, { text: string; bg: string }> = {
    vehicles: { text: 'text-blue-600', bg: 'bg-blue-50' },
    users: { text: 'text-green-600', bg: 'bg-green-50' },
    rapports: { text: 'text-purple-600', bg: 'bg-purple-50' },
    default: { text: 'text-gray-600', bg: 'bg-gray-50' },
  };

  const parseDetails = (activity: ActivityItem): string => {
    try {
      const details = JSON.parse(activity.details);
      if (activity.tableName === 'vehicles') {
        if (activity.action === 'MODIFICATION') {
          const [beforeStr, afterStr] = details.info.split('|');
          const before = JSON.parse(beforeStr.replace('Avant: ', ''));
          const after = JSON.parse(afterStr.replace('Après: ', ''));
          return `Modification véhicule ${after.numeroImmatriculation} - ${after.marque} (${before.region} → ${after.region})`;
        } else if (activity.action === 'SUPPRESSION') {
          return `Suppression véhicule ${details.numeroImmatriculation}`;
        } else if (activity.action === 'LISTE') {
          return details.info;
        }
      } else if (activity.tableName === 'rapports') {
        return `Rapport : ${details.info.replace('Téléchargement du rapport : ', '')}`;
      } else if (activity.tableName === 'communes' || activity.tableName === 'districts') {
        return `${activity.action} : ${details.nomCommune || details.nomDistrict || ''}`;
      }
      return details.info || JSON.stringify(details);
    } catch (e) {
      console.error('Erreur récupération des logs :', e);
      return activity.details; // fallback
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result: ActivityItem[] = await fetchRecentLogs();
        setActivities(result);
      } catch (e) {
        console.error('Erreur récupération des logs :', e);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <p className="text-center text-gray-500">Chargement...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-900">Activités Récentes</h3>
        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">Voir tout</button>
      </div>

      <div className="space-y-4">
        {activities.map((activity) => {
          const type = activity.tableName.toLowerCase();
          const Icon: IconType = iconMap[type] || iconMap['default'];
          const colors = colorMap[type] || colorMap['default'];

          return (
            <div key={activity.id} className="flex items-start space-x-4">
              <div className={`p-2 rounded-lg ${colors.bg}`}>
                <Icon size={16} className={colors.text} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{activity.action} - {activity.tableName}</p>
                <p className="text-sm text-gray-600 truncate">{parseDetails(activity)} (par {activity.userName})</p>
                <div className="flex items-center mt-1">
                  <Clock size={12} className="text-gray-400 mr-1" />
                  <span className="text-xs text-gray-500">{activity.time}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <button className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 py-2 px-4 rounded-lg text-sm font-medium transition-colors">
          Charger plus d'activités
        </button>
      </div>
    </div>
  );
};
