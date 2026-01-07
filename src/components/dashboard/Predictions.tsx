import React, { useEffect, useState } from "react";
import { EnergyChart } from "./EnergyChart"; // chemin selon ton dossier
import { TrendingUp, Calendar, Target, BarChart3 } from "lucide-react";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  ReferenceLine,
  Legend,
} from "recharts";
import { getPrediction } from "../../api/prediction";
interface Prediction {
  annee: number;
  prediction: number;
  borne_basse: number;
  borne_haute: number;
}

export const Predictions: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const [data, setData] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(true);
  const [numberOfYears] = useState<number>(4);
  const [chartType, setChartType] = useState<"area" | "bar">("area");

  useEffect(() => {
    const fetchPredictions = async () => {
      try {
        const result = await getPrediction("3"); // ici tu peux changer l'année
        console.log("Données reçues:", result);
        setData(result.predictions || []);
      } catch (error) {
        console.error("Erreur lors de la récupération des prédictions :", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPredictions();
  }, []);

  if (loading) return <p className="text-center mt-10">Chargement...</p>;

  const displayedYears = Array.from({ length: numberOfYears }, (_, i) => currentYear + i);
  const displayedPredictions = data.filter((item) => displayedYears.includes(item.annee));

  // Trouver max et min
  const maxPrediction = Math.max(...displayedPredictions.map((d) => d.prediction));
  const minPrediction = Math.min(...displayedPredictions.map((d) => d.prediction));

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
        📊 Prédiction d’immatriculations de véhicules
      </h1>

      {/* Choix du type de graphique */}
      <div className="text-center mb-6">
        <button
          onClick={() => setChartType("area")}
          className={`px-4 py-2 rounded-l font-semibold ${
            chartType === "area" ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700"
          }`}
        >
          Area Chart
        </button>
        <button
          onClick={() => setChartType("bar")}
          className={`px-4 py-2 rounded-r font-semibold ${
            chartType === "bar" ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700"
          }`}
        >
          Bar Chart
        </button>
      </div>

      {/* Chart */}
      {displayedPredictions.length > 0 && (
        <div className="bg-white p-6 rounded-2xl shadow-md mb-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Évolution des prédictions</h2>
          <ResponsiveContainer width="100%" height={400}>
            {chartType === "area" ? (
              <AreaChart data={displayedPredictions}>
                <defs>
                  <linearGradient id="colorPrediction" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#a5dbb8ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="annee" tick={{ fontSize: 14 }} />
                <YAxis tick={{ fontSize: 14 }} />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="prediction"
                  stroke="#16a34a"
                  strokeWidth={3}
                  fill="url(#colorPrediction)"
                  name="Prévision"
                />
                {/* Zone de confiance */}
                <Area
                  type="monotone"
                  dataKey="borne_haute"
                  stroke="none"
                  fill="#bbf7d0"
                  fillOpacity={0.3}
                  name="Borne haute"
                />
                <Area
                  type="monotone"
                  dataKey="borne_basse"
                  stroke="none"
                  fill="#fef3c7"
                  fillOpacity={0.3}
                  name="Borne basse"
                />
                {/* Max et min */}
                <ReferenceLine y={maxPrediction} stroke="#f43f5e" strokeDasharray="3 3" label="Max" />
                <ReferenceLine y={minPrediction} stroke="#3b82f6" strokeDasharray="3 3" label="Min" />
              </AreaChart>
            ) : (
              <BarChart data={displayedPredictions}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="annee" tick={{ fontSize: 14 }} />
                <YAxis tick={{ fontSize: 14 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="prediction" fill="#22c55e" radius={[10, 10, 0, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      )}

      {/* Cartes par année */}
      <div className="grid md:grid-cols-3 gap-6">
        {displayedPredictions.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-700">Année {item.annee}</h2>
              <Calendar className="text-blue-500" />
            </div>

            <div className="text-gray-600 mb-2 flex items-center gap-2">
              <TrendingUp className="text-green-500" />
              <span>
                <strong>Prévision :</strong> {item.prediction.toLocaleString()} véhicules
              </span>
            </div>

            <div className="text-gray-600 mb-2 flex items-center gap-2">
              <Target className="text-orange-500" />
              <span>
                <strong>Borne basse :</strong> {item.borne_basse.toLocaleString()}
              </span>
            </div>

            <div className="text-gray-600 flex items-center gap-2">
              <BarChart3 className="text-purple-500" />
              <span>
                <strong>Borne haute :</strong> {item.borne_haute.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>

      <EnergyChart year={new Date().getFullYear()} />
    </div>
  );
};
