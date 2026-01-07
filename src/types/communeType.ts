export type Communes = {
  id: number;
  nomCommune: string;
  district?: {
    id: number;
    nomDistrict: string;
    regions?: {
      id: number;
      nom_region: string;
    };
  };
};
