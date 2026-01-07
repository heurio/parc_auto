import React, { useEffect, useState } from 'react';
import { getTop3Energy } from '../../api/sourcesEnergie';
import { getTop3Marque } from '../../api/marque';
import { getTop3Regions } from '../../api/region';

interface EnergyItem {
  name: string;
  value: number;
  percent: number;
  colorClass: string; 
}

export const VehicleChart: React.FC = () => {
  const [energyData, setEnergyData] = useState<EnergyItem[]>([]);
  const [marqueData, setMarqueData] = useState<EnergyItem[]>([]);
  const [regionData, setRegionData] = useState<EnergyItem[]>([]);
  const [loading, setLoading] = useState(true);

  const ÉnergiecolorMap: Record<string, string> = {
    gazoil: 'bg-gray-700',
    Essence: 'bg-green-500',
    Diesel: 'bg-yellow-500',
    GPL: 'bg-orange-500',
    GNV: 'bg-teal-500',
    Électrique: 'bg-blue-500',
    Electrique: 'bg-blue-500',
    Hybride: 'bg-purple-500',
    Bioéthanol: 'bg-teal-400',
    Hydrogène: 'bg-cyan-400',
    'e-Fuel': 'bg-red-500',
  };
  const marqueColorMap: Record<string, string> = {
      Toyota: 'bg-red-600',
      Renault: 'bg-yellow-400',
      BMW: 'bg-blue-700',
      Mercedes: 'bg-gray-500',
      Peugeot: 'bg-blue-500',
      Nissan: 'bg-red-500',
      Ford: 'bg-blue-600',
      Audi: 'bg-gray-700',
      Hyundai: 'bg-cyan-500',
      Kia: 'bg-red-500',
    };

  const regionColorMap: Record<string, string> = {
  "ATSIMO ANDREFANA": "bg-blue-600",
  "MENABE": "bg-green-500",
  "ANDROY": "bg-red-400",
  "ANOSY": "bg-blue-400"
};
  useEffect(() => {
    const fetchTop3 = async () => {
      try {
        const result = (await getTop3Energy()) as Record<string,number>;

        const top3WithPercent: EnergyItem[] = Object.entries(result).map(
        ([name, value]) => ({
          name,
          value: value,       
          percent: value,    
          colorClass: ÉnergiecolorMap[name] || 'bg-gray-400',
        })
      );

        setEnergyData(top3WithPercent);
      } catch (e) {
        console.error('Erreur récupération dashboard :', e);
      }
    };

    const fetchMarques = async () => {
    try {
      
      const result = (await getTop3Marque()) as Record<string, number>;

      const formattedData: EnergyItem[] = Object.entries(result).map(
        ([name, value]) => ({
          name,
          value: value,       
          percent: value,     
          colorClass: marqueColorMap[name] || 'bg-gray-400',
        })
      );

      setMarqueData(formattedData);
    } catch (e) {
      console.error('Erreur récupération dashboard :', e);
    }
  };
  const fetchRegions = async () => {
    try {
      
      const result = (await getTop3Regions()) as Record<string, number>;

      const formattedData: EnergyItem[] = Object.entries(result).map(
        ([name, value]) => ({
          name,
          value: value, 
          percent: value,  
          colorClass: regionColorMap[name] || 'bg-gray-400',
        })
      );

      setRegionData(formattedData);
    } catch (e) {
      console.error('Erreur récupération dashboard :', e);
    }
  };


    
    const loadAll = async () => {
      await Promise.all([fetchTop3(), fetchMarques(), fetchRegions()]);
      setLoading(false);
    };

    loadAll();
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

      {/* --- TOP ÉNERGIES --- */}
      <div className="flex items-center border-t mt-9 justify-between mb-6">
        <h3 className="text-xl font-semibold mt-9 text-gray-900">
          Répartition par Énergie (Top 3)
        </h3>
      </div>

      <div className="space-y-4">
        {energyData.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${item.colorClass}`}></div>
              <span className="text-sm font-medium text-gray-700">{item.name}</span>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-32 bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${item.colorClass}`}
                  style={{ width: `${item.percent}%` }}
                ></div>
              </div>
              <span className="text-sm font-semibold text-gray-900 w-10">{item.percent}%</span>
            </div>
          </div>
        ))}
      </div>

      {/* <div className="mt-6 pt-4 border-gray-200">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900">{energyData[0]?.value || 0}</p>
            <p className="text-sm text-gray-600">Top énergie</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-600">
              {energyData.reduce((a, b) => a + b.value, 0)}
            </p>
            <p className="text-sm text-gray-600">Total top 3</p>
          </div>
        </div>
      </div> */}

      {/* --- TOP MARQUES --- */}
      <div className="flex items-center border-t mt-9 justify-between mb-6">
        <h3 className="text-xl font-semibold mt-9 text-gray-900">
          Répartition par Marque (Top 3)
        </h3>
      </div>

      <div className="space-y-4">
        {marqueData.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${item.colorClass}`}></div>
              <span className="text-sm font-medium text-gray-700">{item.name}</span>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-32 bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${item.colorClass}`}
                  style={{ width: `${item.percent}%` }}
                ></div>
              </div>
              <span className="text-sm font-semibold text-gray-900 w-10">{item.percent}%</span>
            </div>
          </div>
        ))}
      </div>

      {/* --- TOP REGIONS --- */}
      <div className="flex items-center border-t mt-9 justify-between mb-6">
        <h3 className="text-xl font-semibold mt-9 text-gray-900">
          Répartition par Regions (Top 3)
        </h3>
      </div>

      <div className="space-y-4">
        {regionData.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${item.colorClass}`}></div>
              <span className="text-sm font-medium text-gray-700">{item.name}</span>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-32 bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${item.colorClass}`}
                  style={{ width: `${item.percent}%` }}
                ></div>
              </div>
              <span className="text-sm font-semibold text-gray-900 w-10">{item.percent}%</span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

