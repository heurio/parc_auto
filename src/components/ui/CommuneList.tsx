import Swal from "sweetalert2";
import React, { useState, useEffect, useCallback } from "react";
import { Eye, Edit, Trash2, Search, Filter, Download } from "lucide-react";
import DataTable, { Column } from "../data/DataTable";
import {getCommune,deleteCommune} from "../../api/commune.ts";
import { getSourcesEnergie } from "../../api/sourcesEnergie.ts";
import { SourceEnergie } from "../../types/energieType.ts";
import { Communes } from '../../types/communeType';

export const CommuneList: React.FC = () => {
  // =====================
  // States
  // =====================
  const [searchTerm, setSearchTerm] = useState(""); // valeur live saisie par l'utilisateur
  const [searchQuery, setSearchQuery] = useState(""); // valeur utilisée pour la recherche backend (debounce)
  const [selectedFilter, setSelectedFilter] = useState("all"); // filtre énergie
  const [selectedFilterRegions,setSelectedFilterRegions] = useState("all");
  const [communes, setCommunes] = useState<Communes[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(4); // nombre de résultats par page
  const [totalPages, setTotalPages] = useState(1);
  // State pour stocker les sources d’énergie
  const [energies, setEnergies] = useState<string[]>([]);

  
  // =====================
  // Fetch des énergies depuis le backend
  // =====================
 
  useEffect(() => {
    const fetchEnergies = async () => {
      try {
        const data = await getSourcesEnergie(); // ton API
        // Si data est un tableau d’objets avec un champ type_energie
        setEnergies(data.map((e: SourceEnergie) => e.type_energie));
      } catch (err) {
        console.error("Erreur récupération énergies :", err);
      }
    };

    fetchEnergies();
  }, []);
// =====================
  // Debounce recherche
  // =====================
  useEffect(() => {
    const handler = setTimeout(() => {
      setPage(0); // remettre à la première page
      setSearchQuery(searchTerm); // déclenche fetchVehicles via useEffect
    }, 600);

    return () => clearTimeout(handler);
  }, [searchTerm]);
  // =====================
  // Fetch Vehicles
  // =====================
  const fetchCommunes = useCallback(() => {
    setLoading(true);
    getCommune(page, size, searchQuery, selectedFilter,selectedFilterRegions)
      .then((data) => {
        setCommunes(data.content || []);
        setTotalPages(data.totalPages || 1);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Erreur lors de la récupération des véhicules :", error);
        setLoading(false);
      });
  }, [page, size, searchQuery, selectedFilter,selectedFilterRegions]);
  

  // Appel fetchVehicles quand page, searchQuery ou filtre change
  useEffect(() => {
    fetchCommunes();
  }, [fetchCommunes]);



  // =====================
  // Actions sur un véhicule
  // =====================
  

  const handleDelete = async (id: number) => {
    Swal.fire({
      title: "Êtes-vous sûr ?",
      text: "Cette voiture sera supprimée définitivement.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Oui, supprimer",
      cancelButtonText: "Annuler",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteCommune(id);
          setCommunes((prev) => prev.filter((v) => v.id !== id));
          Swal.fire({
            icon: "success",
            title: "Supprimée !",
            text: "La voiture a bien été supprimée.",
            showConfirmButton: false,
            timer: 1500,
          });
          fetchCommunes();
        } catch (err) {
          console.error("Erreur suppression:", err);
          Swal.fire({
            icon: "error",
            title: "Erreur",
            text: "Impossible de supprimer la voiture.",
            showConfirmButton: false,
            timer: 2000,
          });
          fetchCommunes();
        }
      }
    });
  };

  // =====================
  // Colonnes de la table
  // =====================
  const columns: Column<Communes>[] = [
    { header: "Communes", accessor: "nomCommune" },

    { 
      header: "Districts",
      render: (row: Communes) => (
        <div className="flex flex-col">
          <span className="text-sm font-medium text-gray-600">{row.district?.nomDistrict || ""}</span>
          <span className="text-sm text-gray-500">{row.district?.regions?.nom_region || "-"}</span>
        </div>
      ),
    },

    { 
      header: "Regions",
      render: (row: Communes) => (
        <div className="flex flex-col">
          <span className="text-sm font-medium text-gray-600">{row.district?.regions?.nom_region || "-"}</span>
        </div>
      ),
    },

    {
      header: "Actions",
      render: (row: Communes) => (
        <div className="flex items-center space-x-2">
          <button className="text-blue-600 hover:text-blue-900 p-1" title="Voir plus">
            <Eye size={16} />
          </button>
          <button
            className="text-green-600 hover:text-green-900 p-1"
            title="Modifier"
          >
            <Edit size={16} />
          </button>
          <button
            className="text-red-600 hover:text-red-900 p-1"
            onClick={() => row.id !== undefined && handleDelete(row.id)}
            title="Supprimer"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  // =====================
  // Chargement
  // =====================
  if (loading) return <p>Chargement des véhicules...</p>;

  // =====================
  // Render
  // =====================
  return (
    <div className="space-y-6">
      {/* Header et Formulaire */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestion des Communes</h1>
          <p className="text-gray-600 mt-2">{communes.length} Commune(s) trouvé(s)</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Download size={20} />
            <span>Exporter</span>
          </button>
        </div>
      </div>

      {/* Filtres */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Recherche */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Rechercher par immatriculation, marque..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Filtre énergie */}
          <div className="flex items-center space-x-2">
            <Filter size={20} className="text-gray-400" />
            <label htmlFor="energy" className="sr-only">Filtrer par énergie</label>
            <select
              id="energy"
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="flex-1 py-2 px-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Toutes énergies</option>
              {energies.map((type) => (
                <option key={type} value={type.toLowerCase()}>
                  {type}
                </option>
              ))}
            </select>
          </div>
          {/* filtre regions */}
          <div className="flex items-center space-x-2">
            <Filter size={20} className="text-gray-400" />
            <label htmlFor="energy" className="sr-only">Filtrer par region</label>
            <select
              id="energy"
              value={selectedFilterRegions}
              onChange={(e) => setSelectedFilterRegions(e.target.value)}
              className="flex-1 py-2 px-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Toutes regions</option>
              <option value="ANDROY">Androy</option>
              <option value="ANOSY">Anosy</option>
              <option value="ATSIMO ANDREFANA">Atsimo Andrefana</option>
              <option value="MENABE">Menabe</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <DataTable<Communes> columns={columns} data={communes} />

      {/* Pagination */}
      <div className="flex justify-between items-center p-4 bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-700">Afficher</span>
          <label htmlFor="nbrAfficher" className="sr-only">Nombre d'éléments</label>
          <select
            id="nbrAfficher"
            value={size}
            onChange={(e) => { setSize(parseInt(e.target.value)); setPage(0); }}
            className="border border-gray-300 rounded px-2 py-1 text-sm"
          >
            <option value={4}>4</option>
            <option value={8}>8</option>
            <option value={12}>12</option>
          </select>
          <span className="text-sm text-gray-700">résultats</span>
        </div>
        <div className="flex items-center space-x-2">
          {page > 0 && (
            <button onClick={() => setPage(page - 1)} className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              Précédent
            </button>
          )}
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`px-3 py-1 border rounded text-sm ${page === i ? "bg-blue-500 text-white border-blue-500" : "border-gray-300 hover:bg-gray-50"}`}
            >
              {i + 1}
            </button>
          ))}
          {page < totalPages - 1 && (
            <button onClick={() => setPage(page + 1)} className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">
              Suivant
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
