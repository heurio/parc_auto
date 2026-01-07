import React, { useState,useEffect } from 'react';
import Swal from "sweetalert2";
import { downloadRapport, getRapport } from '../../api/rapportApi';
import { FileText, Download, Calendar, Filter, PieChart, BarChart3,Eye,Trash2 } from 'lucide-react';//TrendingUp
import { Rapports } from '../../types/rapportType';
import DataTable, { Column } from "../data/DataTable";
import { deleteRapport } from '../../api/rapportApi';
import { generateRapportVehicules } from '../../api/rapportApi';
import { generateRapportEnergie } from '../../api/rapportApi';

export const Reports: React.FC = () => {
  const [rapport, setRapport] = useState<Rapports[]>([]);
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedDistrict, setSelectedDistrict] = useState('all');

const handleGenerateVehiculeReport = async () => {
  const { value: formValues } = await Swal.fire({
    title: "Générer un rapport véhicules",
    html: `
      <div class="flex gap-3 mt-4">
        <input id="annee" type="number" placeholder="Année (ex: 2025)" 
          class="border border-gray-300 rounded-lg p-2 w-1/2" />
        <select id="semestre" class="border border-gray-300 rounded-lg p-2 w-1/2">
          <option value="1">1er semestre</option>
          <option value="2">2e semestre</option>
        </select>
      </div>
    `,
    focusConfirm: false,
    showCancelButton: true,
    cancelButtonText: "Annuler",
    confirmButtonText: "Générer",
    customClass: {
      popup: 'rounded-xl shadow-lg border border-gray-200 p-6'
    },
    preConfirm: () => {
      const annee = Number((document.getElementById("annee") as HTMLInputElement).value);
      const semestre = Number((document.getElementById("semestre") as HTMLSelectElement).value);
      if (!annee) {
        Swal.showValidationMessage("Veuillez entrer une année valide");
        return;
      }
      return { annee, semestre };
    },
  });

  if (!formValues) return;

  try {
    await generateRapportVehicules(formValues.annee, formValues.semestre);

    Swal.fire({
      icon: "success",
      title: "Rapport généré avec succès",
      text: `Le rapport pour l'année ${formValues.annee}, semestre ${formValues.semestre} a été créé.`,
      showConfirmButton: true,
      confirmButtonText: "OK",
      customClass: {
        popup: 'rounded-xl shadow-lg border border-gray-200 p-6',
        confirmButton: 'bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700'
      }
    });

    fetchRapport(); // Recharge la liste des rapports
  } catch (error) {
    console.error(error);
    Swal.fire({
      icon: "error",
      title: "Erreur",
      text: "Impossible de générer le rapport",
      showConfirmButton: true,
      confirmButtonText: "OK",
      customClass: {
        popup: 'rounded-xl shadow-lg border border-gray-200 p-6',
        confirmButton: 'bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700'
      }
    });
  }
};
  const generateRapportEnergies = async()=> {
    await generateRapportEnergie()
    try{
      Swal.fire({
      icon: "success",
      title: "Rapport généré avec succès",
      showConfirmButton: true,
      confirmButtonText: "OK",
      customClass: {
        popup: 'rounded-xl shadow-lg border border-gray-200 p-6',
        confirmButton: 'bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700'
      }
    });

    fetchRapport(); // Recharge la liste des rapports
  } catch (error) {
    console.error(error);
    Swal.fire({
      icon: "error",
      title: "Erreur",
      text: "Impossible de générer le rapport",
      showConfirmButton: true,
      confirmButtonText: "OK",
      customClass: {
        popup: 'rounded-xl shadow-lg border border-gray-200 p-6',
        confirmButton: 'bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700'
      }
    });
  }
    
  }
  const fetchRapport = async () => {
      try {
        const data = await getRapport(); // ton API
        setRapport(data|| []);
      } catch (err) {
        console.error("Erreur récupération énergies :", err);
      }
    };
  useEffect(() => {
    fetchRapport();
  }, []);
  const download = async (nomPdf: string) => {
  try {
    const response = await downloadRapport(nomPdf);

    // Création d’un lien temporaire pour déclencher le téléchargement
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", nomPdf);
    document.body.appendChild(link);
    link.click();

    // Nettoyage
    link.parentNode?.removeChild(link);
    window.URL.revokeObjectURL(url);

    Swal.fire({
      icon: "success",
      title: "Téléchargée !",
      text: "Le rapport a bien été téléchargé.",
      showConfirmButton: false,
      timer: 1500,
    });

    fetchRapport();
  } catch (error) {
    console.error(error);
    Swal.fire({
      icon: "error",
      title: "Erreur",
      text: "Impossible d'effectuer le téléchargement.",
    });
  }
};
// =====================
  // Suppression
  // =====================
  const handleDelete = async (id: number) => {
    Swal.fire({
      title: "Êtes-vous sûr ?",
      text: "Cet fichier sera supprimé définitivement.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Oui, supprimer",
      cancelButtonText: "Annuler",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteRapport(id);
          Swal.fire({
            icon: "success",
            title: "Supprimé !",
            text: "Le fichier a été supprimé avec succès.",
            showConfirmButton: false,
            timer: 1500,
          });
          fetchRapport();
        } catch (err) {
          console.error("Erreur suppression :", err);
          Swal.fire({
            icon: "error",
            title: "Erreur",
            text: "Impossible de supprimer cet fichier.",
            showConfirmButton: false,
            timer: 2000,
          });
        }
      }
    });
  };
  const reportTypes = [
    {
      id: 'vehicles',
      title: 'Rapport Véhicules',
      description: 'Statistiques par commune et district',
      icon: PieChart,
      color: 'blue',
      action: handleGenerateVehiculeReport,
    },
    {
      id: 'energy',
      title: 'Analyse Énergétique',
      description: 'Répartition des types d’énergie',
      icon: BarChart3,
      color: 'green',
      action: generateRapportEnergies,
    },
    // {
    //   id: 'growth',
    //   title: 'Croissance & Tendances',
    //   description: 'Prévisions et analyses temporelles',
    //   icon: TrendingUp,
    //   color: 'orange',
    //   action: () => Swal.fire("Module en développement"),
    // },
    {
      id: 'users',
      title: 'Rapport Utilisateurs',
      description: 'Activité et statistiques des utilisateurs',
      icon: FileText,
      color: 'purple',
      action: () => Swal.fire("En cours d’implémentation"),
    },
  ];


  const getColorClasses = (color: string) => {
    const colors = {
      blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200' },
      green: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-200' },
      orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-200' },
      purple: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-200' },
    };
    return colors[color as keyof typeof colors];
  };
  const columns: Column<Rapports>[] = [
      { 
          header: "Rapport générer",
          render: (row: Rapports) => (
            <div className="flex items-center space-x-3">
              <FileText size={16} className="text-red-500" />
                <span>{row.nomPdf || ""}</span>
            </div>
          ),
        },
      { header: "Type de rapport", accessor: "typeRapport" },
      {
        header: "Date généreration du pdf",
        render: (row: Rapports) => {
        if (!row.dateGeneration) return '';
          const date = new Date(row.dateGeneration);
          const dateStr = new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' }).format(date);
          const timeStr = new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', hour12: false }).format(date);
          return `${dateStr} à ${timeStr}`;
        },
      },
      {
      header: "Actions",
      render: (row: Rapports) => (
        <div className="flex items-center space-x-2">
          <button className="text-blue-600 hover:text-blue-900 p-1" title="Voir plus">
            <Eye size={16} />
          </button>
          <button
            className="text-blue-600 hover:text-red-900 p-1"
            onClick={() => row.id !== undefined && download(row.nomPdf)}
            title="Telecharger"
          >
            <Download size={16} />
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
     
    ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Rapports et Analyses</h1>
          <p className="text-gray-600 mt-2">
            Génération et consultation des rapports statistiques
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <label htmlFor="periode" className="sr-only">periode</label>
          <select
            id='periode'
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="week">Cette semaine</option>
            <option value="month">Ce mois</option>
            <option value="quarter">Ce trimestre</option>
            <option value="year">Cette année</option>
          </select>
          <label htmlFor="distr" className="sr-only">triage par district</label>
          <select
            id='distr'
            value={selectedDistrict}
            onChange={(e) => setSelectedDistrict(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Tous les districts</option>
            <option value="ambatondrazaka">Ambatondrazaka</option>
            <option value="moramanga">Moramanga</option>
            <option value="andilamena">Andilamena</option>
          </select>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <FileText className="text-blue-600" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">47</p>
              <p className="text-sm text-gray-600">Rapports générés</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-50 rounded-lg">
              <Download className="text-green-600" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">892</p>
              <p className="text-sm text-gray-600">Téléchargements</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-50 rounded-lg">
              <Calendar className="text-orange-600" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">12</p>
              <p className="text-sm text-gray-600">Ce mois</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-50 rounded-lg">
              <Filter className="text-purple-600" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">8</p>
              <p className="text-sm text-gray-600">Types de rapport</p>
            </div>
          </div>
        </div>
      </div>

      {/* TYPES DE RAPPORTS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {reportTypes.map((report) => {
          const Icon = report.icon;
          const colors = getColorClasses(report.color);

          return (
            <div key={report.id} className={`border rounded-xl p-6 hover:shadow-md ${colors.border}`}>
              <div className={`p-3 rounded-lg ${colors.bg} w-fit mb-4`}>
                <Icon size={24} className={colors.text} />
              </div>

              <h4 className="text-lg font-semibold">{report.title}</h4>
              <p className="text-sm text-gray-600">{report.description}</p>

              <button
                className={`w-full py-2 px-4 rounded-lg font-medium mt-4 ${colors.bg} ${colors.text}`}
                onClick={report.action}
              >
                Générer Rapport
              </button>
            </div>
          );
        })}
      </div>
      {/* Recent Reports */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">
            Rapports Récents
          </h3>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            Voir tout
          </button>
        </div>
        <DataTable<Rapports> columns={columns} data={rapport} />
      </div>
    </div>
  );
};
