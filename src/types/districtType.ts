export type Districts = {
  id: number;
  nomDistrict: string;
  regions?: {
    id: number;
    nom_region: string;
  };
};