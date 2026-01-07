import { Communes } from "./communeType";
import { Districts } from "./districtType";
// Type générique pour les options de Select
export interface Option {
  id: number;
  value: string;
  label: string;
}

export interface NewVehicle {
  numeroImmatriculation: string;
  dateCirculation: string;
  puissance: number;
  dateEnregistrement?:string;
  poids: number;
  chargeUtile: number;
  nbPlaces: number;
  region?:{ id: number | null; nom_region?: string } | null;
  district?:{ id: number | null; nomDistrict?: string } | null;
  commune: { id: number | null; nom_commune?: string } | null;
  lot: { id: number | null; type_lot?: string } | null;
  marque: { id: number | null; nom_marque?: string } | null;
  genre: { id: number | null; nom_genre?: string } | null;
  sourceEnergie: { id: number | null; type_energie?: string } | null;
  carrosserie: { id: number | null; nom_carrosserie?: string } | null;
}

export interface Vehicle {
  id?: number;
  numeroImmatriculation: string;
  marque?: { id:number; nom_marque: string };
  genre?: { id:number; nom_genre: string };
  sourceEnergie?: { id:number; type_energie: string };
  carrosserie?: { id:number; nom_carrosserie: string };
  puissance?: number;
  poids?: number;
  chargeUtile?: number;
  poidsTotal?: number;
  nbPlaces?: number;
  commune?:Communes; 
  district?:Districts;
  dateCirculation?: string;
  dateEnregistrement?:Date;
  lot?: { id: number ; type_lot: string } ;
}