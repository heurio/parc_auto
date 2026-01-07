
import React, { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { getEnergieByYear } from "../../api/sourcesEnergie";
interface MonthlyEnergyData {
  mois: number;
  essence: number;
  diesel: number;
  electrique: number;
  gasoil:number;
  bioéthanol:number;
  GNV:number;
  GPL:number;
  hybride:number;
  hydrogène:number;
  eFuel:number;
}

interface EnergyChartProps {
  year: number;
}

export const EnergyChart: React.FC<EnergyChartProps> = ({ year }) => {
  const [data, setData] = useState<MonthlyEnergyData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const json = await getEnergieByYear(year);
        setData(json || []);
      } catch (err) {
        console.error("Erreur lors du chargement des données d'énergie :", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [year]);

  if (loading)
    return (
      <p className="text-center mt-6 text-gray-500 text-lg font-medium">
        Chargement du diagramme...
      </p>
    );

  return (
    <div className="bg-white p-8 rounded-3xl shadow-xl mt-6 border border-gray-100">
      <h2 className="text-2xl font-bold mb-6 text-gray-700 text-center">
        Évolution des véhicules par énergie ({year})
      </h2>
      <ResponsiveContainer width="100%" height={500}>
        <AreaChart
          data={data}
          margin={{ top: 20, right: 40, left: 20, bottom: 20 }}
        >
          <CartesianGrid strokeDasharray="4 4" stroke="#e5e7eb" />
          <XAxis
            dataKey="mois"
            tickFormatter={(v) => `M${v}`}
            tick={{ fontSize: 14, fill: "#6b7280" }}
          />
          <YAxis
            tick={{ fontSize: 14, fill: "#6b7280" }}
            label={{
              value: "Nombre de véhicules",
              angle: -90,
              position: "insideLeft",
              fill: "#6b7280",
              fontSize: 14,
            }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#f9fafb",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              padding: "10px",
            }}
          />
          <Legend
            verticalAlign="top"
            align="center"
            wrapperStyle={{ fontSize: 16 }}
          />
          {/* 🔹 2. Gazoil */}
          <Area
            type="monotone"
            dataKey="gazoil"
            name="Gazoil"
            stroke="#4b5563"     // Gris foncé industriel
            fill="#9ca3af"       // Gris clair métallique
            fillOpacity={0.6}
            activeDot={{ r: 6 }}
          />
          {/* 🔹 1. Essence */}
          <Area
            type="monotone"
            dataKey="Essence"
            name="Essence"
            stroke="#22c55e"     // Vert vif (écologique)
            fill="#a7f3d0"       // Vert clair
            fillOpacity={0.6}
            activeDot={{ r: 6 }}
          />

          {/* 🔹 3. Diesel */}
          <Area
            type="monotone"
            dataKey="diesel"
            name="Diesel"
            stroke="#facc15"     // Jaune chaud
            fill="#fef3c7"       // Jaune clair
            fillOpacity={0.6}
            activeDot={{ r: 6 }}
          />

          {/* 🔹 4. GPL */}
          <Area
            type="monotone"
            dataKey="gpl"
            name="GPL"
            stroke="#f97316"     // Orange foncé (gaz)
            fill="#fed7aa"       // Orange clair
            fillOpacity={0.6}
            activeDot={{ r: 6 }}
          />

          {/* 🔹 5. GNV */}
          <Area
            type="monotone"
            dataKey="gnv"
            name="GNV"
            stroke="#14b8a6"     // Turquoise
            fill="#99f6e4"       // Turquoise clair
            fillOpacity={0.6}
            activeDot={{ r: 6 }}
          />

          {/* 🔹 6. Électrique */}
          <Area
            type="monotone"
            dataKey="electrique"
            name="Électrique"
            stroke="#3b82f6"     // Bleu vif
            fill="#bfdbfe"       // Bleu clair
            fillOpacity={0.6}
            activeDot={{ r: 6 }}
          />

          {/* 🔹 7. Hybride */}
          <Area
            type="monotone"
            dataKey="hybride"
            name="Hybride"
            stroke="#8b5cf6"     // Violet (mix techno)
            fill="#ddd6fe"       // Violet clair
            fillOpacity={0.6}
            activeDot={{ r: 6 }}
          />

          {/* 🔹 8. Bioéthanol */}
          <Area
            type="monotone"
            dataKey="bioethanol"
            name="Bioéthanol"
            stroke="#14b8a6"   // Turquoise foncé
            fill="#99f6e4"     // Turquoise clair
            fillOpacity={0.6}
            activeDot={{ r: 6 }}
          />

          {/* 🔹 9. Hydrogène */}
          <Area
            type="monotone"
            dataKey="hydrogene"
            name="Hydrogène"
            stroke="#06b6d4"     // Bleu cyan (futuriste)
            fill="#bae6fd"       // Bleu clair doux
            fillOpacity={0.6}
            activeDot={{ r: 6 }}
          />

          {/* 🔹 10. e-Fuel / Synthétique */}
          <Area
            type="monotone"
            dataKey="e-Fuel"
            name="e-Fuel"
            stroke="#dc2626"     // Rouge profond (innovation)
            fill="#fecaca"       // Rouge rosé
            fillOpacity={0.6}
            activeDot={{ r: 6 }}
          />

        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
