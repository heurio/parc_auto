import Swal from "sweetalert2";
import React, { useState, useEffect, useCallback } from "react";
import { Eye, Edit, Trash2, Search, Filter, Download } from "lucide-react";
import DataTable, { Column } from "../data/DataTable";
import { getUsers, deleteUser } from "../../api/user.ts"; // ✅ ton API
import { Users } from "../../types/userType.ts";

export const UserManagement: React.FC = () => {
  // =====================
  // States
  // =====================
  const [searchTerm, setSearchTerm] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [users, setUsers] = useState<Users[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(5);
  const [totalPages, setTotalPages] = useState(1);

  // =====================
  // Debounce recherche
  // =====================
  useEffect(() => {
    const handler = setTimeout(() => {
      setPage(0);
      setSearchQuery(searchTerm);
    }, 600);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  // =====================
  // Fetch des utilisateurs
  // =====================
  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getUsers();
      let filtered = data;

      // 🔍 Recherche par nom ou email
      if (searchQuery) {
        filtered = filtered.filter(
          (u) =>
           u.username!.toLowerCase().includes(searchQuery.toLowerCase()) ||
            u.email!.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      // 🎭 Filtrage par rôle
      if (selectedRole !== "all") {
        filtered = filtered.filter((u) => u.role === selectedRole);
      }

      // 🚦 Filtrage par statut
      if (selectedStatus !== "all") {
        filtered = filtered.filter((u) => u.statut === selectedStatus);
      }

      // Pagination locale
      const start = page * size;
      const end = start + size;
      const paginated = filtered.slice(start, end);

      setUsers(paginated);
      setTotalPages(Math.ceil(filtered.length / size));
    } catch (err) {
      console.error("Erreur lors du chargement des utilisateurs :", err);
    } finally {
      setLoading(false);
    }
  }, [page, size, searchQuery, selectedRole, selectedStatus]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // =====================
  // Suppression
  // =====================
  const handleDelete = async (id: number) => {
    Swal.fire({
      title: "Êtes-vous sûr ?",
      text: "Cet utilisateur sera supprimé définitivement.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Oui, supprimer",
      cancelButtonText: "Annuler",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteUser(id);
          setUsers((prev) => prev.filter((u) => u.id !== id));
          Swal.fire({
            icon: "success",
            title: "Supprimé !",
            text: "L'utilisateur a été supprimé avec succès.",
            showConfirmButton: false,
            timer: 1500,
          });
          fetchUsers();
        } catch (err) {
          console.error("Erreur suppression :", err);
          Swal.fire({
            icon: "error",
            title: "Erreur",
            text: "Impossible de supprimer cet utilisateur.",
            showConfirmButton: false,
            timer: 2000,
          });
        }
      }
    });
  };

  // =====================
  // Colonnes
  const columns: Column<Users>[] = [
    {header:"Utilisateur",
      render: (row: Users) => (
              <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-400 to-blue-600 flex items-center justify-center">
                <span className="text-white font-medium text-sm">
                    {row.username!.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
            ),
    },
    { header: "Nom d'utilisateur", accessor: "username" },
    { header: "Email", accessor: "email" },
    { header: "Rôle", accessor: "role" },
    { header: "Statut", accessor: "statut" },
    {
      header: "Actions",
      render: (row: Users) => (
        <div className="flex items-center space-x-2">
          <button className="text-blue-600 hover:text-blue-900 p-1" title="Voir plus">
            <Eye size={16} />
          </button>
          <button className="text-green-600 hover:text-green-900 p-1" title="Modifier">
            <Edit size={16} />
          </button>
          <button
            className="text-red-600 hover:text-red-900 p-1"
            onClick={() => handleDelete(row.id!)}
            title="Supprimer"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ),
    },
  ];

  // =====================
  // Render
  // =====================
  if (loading) return <p>Chargement des utilisateurs...</p>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestion des Utilisateurs</h1>
          <p className="text-gray-600 mt-2">{users.length} utilisateur(s) trouvé(s)</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Download size={20} />
            <span>Exporter</span>
          </button>
        </div>
      </div>

      {/* Filtres */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Recherche */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Rechercher par nom ou email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Filtre rôle */}
        <div className="flex items-center space-x-2">
          <Filter size={20} className="text-gray-400" />
          <label htmlFor="role" className="sr-only">Filtrer par rôle</label>
          <select
            id="role"
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="flex-1 py-2 px-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Tous les rôles</option>
            <option value="ADMIN">Admin</option>
            <option value="USER">Utilisateur</option>
          </select>
        </div>

        {/* Filtre statut */}
        <div className="flex items-center space-x-2">
          <Filter size={20} className="text-gray-400" />
          <label htmlFor="statut" className="sr-only">Filtrer par statut</label>
          <select
            id="statut"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="flex-1 py-2 px-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Tous statuts</option>
            <option value="ACTIF">Activer</option>
            <option value="INACTIF">Desactiver</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <DataTable<Users> columns={columns} data={users} />

      {/* Pagination */}
      <div className="flex justify-between items-center p-4 bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-700">Afficher</span>
          <label htmlFor="afficher" className="sr-only">Afficher</label>
          <select
            id="afficher"
            value={size}
            onChange={(e) => { setSize(parseInt(e.target.value)); setPage(0); }}
            className="border border-gray-300 rounded px-2 py-1 text-sm"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={15}>15</option>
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
