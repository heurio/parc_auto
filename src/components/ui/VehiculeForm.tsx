import Swal from "sweetalert2";
import { useState, useEffect } from "react";
import CreatableSelect from "react-select/creatable";
import { Communes } from "../../types/communeType.ts";

import { getCommunes } from "../../api/commune";
import { getMarques } from "../../api/marque";
import { getGenres } from "../../api/genre";
import { getSourcesEnergie } from "../../api/sourcesEnergie";
import { getLots } from "../../api/lot";
import { getCarrosserie } from "../../api/carrosserie";
import { creatVehicle, updateVehicle } from "../../api/vehicle";
import { Vehicle, NewVehicle, Option } from "../../types/vehicleType.ts";
import { getDistrict } from "../../api/district.ts";
import { Districts } from '../../types/districtType';
import { Regions } from "../../types/regionType.ts";
import { getRegion } from "../../api/region.ts";

export interface Region { id?: number; nom_region: string }
export interface District { id?: number; nomDistrict: string }
export interface Commune { id?: number; nom_commune: string; district: { nom_district: string; }; }
export interface Lot { id?: number; type_lot: string; }
export interface Carrosserie { id?: number; nom_carrosserie: string; }
export interface Genre { id?: number; nom_genre: string; }
export interface Energie { id?: number; type_energie: string; }
export interface Marque { id?: number; nom_marque: string; }

interface VehicleFormProps { onVehicleAdded: (v: Vehicle) => void; vehicleToEdit?: Vehicle | null;fermer: () => void;}

export default function VehicleForm({ onVehicleAdded, vehicleToEdit = null,fermer }: VehicleFormProps) {

  // Champs simples
  const [numeroImmatriculation, setNumeroImmatriculation] = useState(vehicleToEdit?.numeroImmatriculation || "");
  const [dateCirculation, setDateCirculation] = useState(vehicleToEdit?.dateCirculation || "");
  const [puissance, setPuissance] = useState<number | "">(vehicleToEdit?.puissance || "");
  const [poids, setPoids] = useState<number | "">(vehicleToEdit?.poids || "");
  const [chargeUtile, setChargeUtile] = useState<number | "">(vehicleToEdit?.chargeUtile || "");
  const [nbPlaces, setNbPlaces] = useState<number | "">(vehicleToEdit?.nbPlaces || "");

  // Champs relationnels
  const [region, setRegion] = useState<Option | null>(
    vehicleToEdit?.commune?.district ?.regions? { value: vehicleToEdit.commune.district?.regions?.nom_region, label: vehicleToEdit.commune.district?.regions?.nom_region, id: vehicleToEdit.commune.district?.regions?.id } : null
  );
  const [district, setDistrict] = useState<Option | null>(
    vehicleToEdit?.commune?.district ? { value: vehicleToEdit.commune.district.nomDistrict, label: vehicleToEdit.commune.district.nomDistrict, id: vehicleToEdit.commune.district.id } : null
  );
  const [commune, setCommune] = useState<Option | null>(
    vehicleToEdit?.commune ? { value: vehicleToEdit.commune.nomCommune, label: vehicleToEdit.commune.nomCommune, id: vehicleToEdit.commune.id } : null
  );
  const [genre, setGenre] = useState<Option | null>(
    vehicleToEdit?.genre ? { value: vehicleToEdit.genre.nom_genre, label: vehicleToEdit.genre.nom_genre, id: vehicleToEdit.genre.id } : null
  );
  const [sourceEnergie, setSourceEnergie] = useState<Option | null>(
    vehicleToEdit?.sourceEnergie ? { value: vehicleToEdit.sourceEnergie.type_energie, label: vehicleToEdit.sourceEnergie.type_energie, id: vehicleToEdit.sourceEnergie.id } : null
  );
  const [marque, setMarque] = useState<Option | null>(
    vehicleToEdit?.marque ? { value: vehicleToEdit.marque.nom_marque, label: vehicleToEdit.marque.nom_marque, id: vehicleToEdit.marque.id } : null
  );
  const [carrosserie, setCarrosserie] = useState<Option | null>(
    vehicleToEdit?.carrosserie ? { value: vehicleToEdit.carrosserie.nom_carrosserie, label: vehicleToEdit.carrosserie.nom_carrosserie, id: vehicleToEdit.carrosserie.id } : null
  );
  const [lot, setLot] = useState<Option | null>(
    vehicleToEdit?.lot ? { value: vehicleToEdit.lot.type_lot, label: vehicleToEdit.lot.type_lot, id: vehicleToEdit.lot.id } : null
  );

  // Options pour les selects
  const [regionsOptions, setRegionsOptions] = useState<Option[]>([]);
  const [districtsOptions, setDistrictsOptions] = useState<Option[]>([]);
  const [communesOptions, setCommunesOptions] = useState<Option[]>([]);
  const [genresOptions, setGenresOptions] = useState<Option[]>([]);
  const [energiesOptions, setEnergiesOptions] = useState<Option[]>([]);
  const [marquesOptions, setMarquesOptions] = useState<Option[]>([]);
  const [carrosseriesOptions, setCarrosseriesOptions] = useState<Option[]>([]);
  const [lotsOptions, setLotsOptions] = useState<Option[]>([]);

  // Validation
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const validate = (): boolean => {
    const newErrors: typeof errors = {};

    if (!numeroImmatriculation.trim()) newErrors.numeroImmatriculation = "Le numéro d'immatriculation est requis.";
    if (!dateCirculation) newErrors.dateCirculation = "La date de circulation est requise.";
    if (puissance === "") newErrors.puissance = "La puissance est requise.";
    else if (isNaN(Number(puissance))) newErrors.puissance = "La puissance doit être un nombre.";
    if (poids === "") newErrors.poids = "Le poids est requis.";
    else if (isNaN(Number(poids))) newErrors.poids = "Le poids doit être un nombre.";
    if (chargeUtile === "") newErrors.chargeUtile = "La charge utile est requise.";
    else if (isNaN(Number(chargeUtile))) newErrors.chargeUtile = "La charge utile doit être un nombre.";
    if (nbPlaces === "" || nbPlaces <= 0) newErrors.nbPlaces = "Le nombre de places doit être supérieur à 0.";
    if (!region) newErrors.region = "Veuillez sélectionner une region.";
    if (!district) newErrors.district = "Veuillez sélectionner une district.";
    if (!commune) newErrors.commune = "Veuillez sélectionner une commune.";
    if (!genre) newErrors.genre = "Veuillez sélectionner un genre.";
    if (!sourceEnergie) newErrors.sourceEnergie = "Veuillez sélectionner une source d'énergie.";
    if (!marque) newErrors.marque = "Veuillez sélectionner une marque.";
    if (!carrosserie) newErrors.carrosserie = "Veuillez sélectionner une carrosserie.";
    if (!lot) newErrors.lot = "Veuillez sélectionner un lot.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Validation globale pour bouton
  const [isFormValid, setIsFormValid] = useState(false);
  useEffect(() => {
    const hasEmptyField =
      !numeroImmatriculation.trim() ||
      !dateCirculation ||
      puissance === "" ||
      poids === "" ||
      chargeUtile === "" ||
      nbPlaces === "" ||
      !region?.value ||
      !district?.value ||
      !commune?.value ||
      !genre?.value ||
      !sourceEnergie?.value ||
      !marque?.value ||
      !carrosserie?.value ||
      !lot?.value;
    setIsFormValid(!hasEmptyField);
  }, [numeroImmatriculation, dateCirculation, puissance, poids, chargeUtile, nbPlaces,region,district, commune, genre, sourceEnergie, marque, carrosserie, lot]);

  // Charger les options
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const regionData = await getRegion();
        setRegionsOptions(regionData.map((r: Regions) => ({ value: r.nom_region, label: r.nom_region, id: r.id })));
        
        const districtData = await getDistrict();
        setDistrictsOptions(districtData.map((d: Districts) => ({ 
          value: d.nomDistrict, 
          label:[ 
            d.nomDistrict,
            d.regions?.nom_region
          ].filter(Boolean).join(" - "),
           id: d.id })));
        
        const communesData = await getCommunes();
        setCommunesOptions(communesData.map((c: Communes) => ({
          value: c.nomCommune,
          label: [
            c.nomCommune,
            c.district?.nomDistrict,
            c.district?.regions?.nom_region
          ].filter(Boolean).join(" - "),

          id: c.id
        })));

        const lotsData = await getLots();
        setLotsOptions(lotsData.map((l: Lot) => ({ value: l.type_lot, label: l.type_lot, id: l.id })));

        const carrosseriesData = await getCarrosserie();
        setCarrosseriesOptions(carrosseriesData.map((c: Carrosserie) => ({ value: c.nom_carrosserie, label: c.nom_carrosserie, id: c.id })));

        const genresData = await getGenres();
        setGenresOptions(genresData.map((g: Genre) => ({ value: g.nom_genre, label: g.nom_genre, id: g.id })));

        const energiesData = await getSourcesEnergie();
        setEnergiesOptions(energiesData.map((e: Energie) => ({ value: e.type_energie, label: e.type_energie, id: e.id })));

        const marquesData = await getMarques();
        setMarquesOptions(marquesData.map((m: Marque) => ({ value: m.nom_marque, label: m.nom_marque, id: m.id })));
      } catch (error) {
        console.error("Erreur chargement options :", error);
      }
    };
    fetchOptions();
  }, []);

  // Soumission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const payload: NewVehicle = {
      numeroImmatriculation,
      dateCirculation,
      puissance:  puissance === "" ? 0 : puissance,
      poids:  poids === "" ? 0 : poids,
      chargeUtile: chargeUtile === "" ? 0 : chargeUtile,
      nbPlaces: nbPlaces === "" ? 0 : nbPlaces,
      region: region?{id: region.id|| null,nom_region: region.value} :null,
      district: district?{id: district.id|| null,nomDistrict: district.value} :null,
      commune: commune ? { id: commune.id || null, nom_commune: commune.value } : null,
      genre: genre ? { id: genre.id || null, nom_genre: genre.value } : null,
      sourceEnergie: sourceEnergie ? { id: sourceEnergie.id || null, type_energie: sourceEnergie.value } : null,
      marque: marque ? { id: marque.id || null, nom_marque: marque.value } : null,
      carrosserie: carrosserie ? { id: carrosserie.id || null, nom_carrosserie: carrosserie.value } : null,
      lot: lot ? { id: lot.id || null, type_lot: lot.value } : null,
    };
    console.log(payload);
    try {
      let saved: Vehicle;
      if (vehicleToEdit) {
        saved = await updateVehicle(vehicleToEdit.id!, payload);
        Swal.fire({ icon: "success", title: "Modifié !", text: "Véhicule modifié avec succès !", showConfirmButton: false, timer: 1500 });
      } else {
        saved = await creatVehicle(payload);
        Swal.fire({ icon: "success", title: "Ajouté !", text: "Véhicule ajouté avec succès !", showConfirmButton: false, timer: 1500 });
      }

      onVehicleAdded(saved);
    } catch (error) {
      console.error(error);
      Swal.fire({ icon: "error", title: "Erreur", text: "Impossible de sauvegarder le véhicule." });
    }
  };

  return (
    <div className="flex space-x-3">

        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white rounded-2xl shadow-lg w-full max-w-3xl p-6">
            <h2 className="text-xl font-bold mb-4">{vehicleToEdit ? "Modifier Véhicule" : "Ajouter un nouveau véhicule"}</h2>

            <form className="grid grid-cols-2 gap-4" onSubmit={handleSubmit}>
              {/* Numéro Immatriculation */}
              <div>
                <label className="block text-sm font-medium text-gray-700">Numéro Immatriculation</label>
                <input
                  type="text"
                  value={numeroImmatriculation}
                  onChange={(e) => setNumeroImmatriculation(e.target.value)}
                  placeholder="1234 ABC 21"
                  className={`mt-1 w-full border rounded-lg px-3 py-2 ${errors.numeroImmatriculation ? "border-red-500" : ""}`}
                />
                {errors.numeroImmatriculation && <p className="text-red-500 text-xs mt-1">{errors.numeroImmatriculation}</p>}
              </div>

              {/* Date de Circulation */}
              <div>
                <label htmlFor="dateCirc" className="block text-sm font-medium text-gray-700">Date de Circulation</label>
                <input
                  id="dateCirc"
                  type="date"
                  value={dateCirculation}
                  onChange={(e) => setDateCirculation(e.target.value)}
                  className={`mt-1 w-full border rounded-lg px-3 py-2 ${errors.dateCirculation ? "border-red-500" : ""}`}
                />
                {errors.dateCirculation && <p className="text-red-500 text-xs mt-1">{errors.dateCirculation}</p>}
              </div>

              {/* Puissance */}
              <div>
                <label htmlFor="puissance" className="block text-sm font-medium text-gray-700">Puissance</label>
                <input
                  id="puissance"
                  type="text"
                  value={puissance}
                  onChange={(e) => setPuissance(Number(e.target.value))}
                  className={`mt-1 w-full border rounded-lg px-3 py-2 ${errors.puissance ? "border-red-500" : ""}`}
                />
                {errors.puissance && <p className="text-red-500 text-xs mt-1">{errors.puissance}</p>}
              </div>

              {/* Poids */}
              <div>
                <label htmlFor="poids" className="block text-sm font-medium text-gray-700">Poids</label>
                <input
                  id="poids"
                  type="text"
                  value={poids}
                  onChange={(e) => setPoids(Number(e.target.value))}
                  className={`mt-1 w-full border rounded-lg px-3 py-2 ${errors.poids ? "border-red-500" : ""}`}
                />
                {errors.poids && <p className="text-red-500 text-xs mt-1">{errors.poids}</p>}
              </div>

              {/* Charge Utile */}
              <div>
                <label htmlFor="charge" className="block text-sm font-medium text-gray-700">Charge Utile</label>
                <input
                  id="charge"
                  type="text"
                  value={chargeUtile}
                  onChange={(e) => setChargeUtile(Number(e.target.value))}
                  className={`mt-1 w-full border rounded-lg px-3 py-2 ${errors.chargeUtile ? "border-red-500" : ""}`}
                />
                {errors.chargeUtile && <p className="text-red-500 text-xs mt-1">{errors.chargeUtile}</p>}
              </div>

              {/* Nombre de places */}
              <div>
                <label htmlFor="nbPl" className="block text-sm font-medium text-gray-700">Nombre de Places</label>
                <input
                  id="nbPl"
                  type="number"
                  value={nbPlaces}
                  onChange={(e) => setNbPlaces(Number(e.target.value))}
                  className={`mt-1 w-full border rounded-lg px-3 py-2 ${errors.nbPlaces ? "border-red-500" : ""}`}
                />
                {errors.nbPlaces && <p className="text-red-500 text-xs mt-1">{errors.nbPlaces}</p>}
              </div>

              {/* Region */}
              <div>
                <label className="block text-sm font-medium text-gray-700">Region</label>
                <CreatableSelect
                  isClearable
                  options={regionsOptions}
                  value={region}
                  onChange={(newValue) => setRegion(newValue as Option)}
                  className={`${errors.region ? "border-red-500" : ""}`}
                />
                {errors.region && <p className="text-red-500 text-xs mt-1">{errors.region}</p>}
              </div>

              {/* District */}
              <div>
                <label className="block text-sm font-medium text-gray-700">District</label>
                <CreatableSelect
                  isClearable
                  options={districtsOptions}
                  value={district}
                  onChange={(newValue) => setDistrict(newValue as Option)}
                  className={`${errors.commune ? "border-red-500" : ""}`}
                />
                {errors.commune && <p className="text-red-500 text-xs mt-1">{errors.district}</p>}
              </div>

              {/* Commune */}
              <div>
                <label className="block text-sm font-medium text-gray-700">Commune</label>
                <CreatableSelect
                  isClearable
                  options={communesOptions}
                  value={commune}
                  onChange={(newValue) => setCommune(newValue as Option)}
                  className={`${errors.commune ? "border-red-500" : ""}`}
                />
                {errors.commune && <p className="text-red-500 text-xs mt-1">{errors.commune}</p>}
              </div>

              {/* Genre */}
              <div>
                <label className="block text-sm font-medium text-gray-700">Genre</label>
                <CreatableSelect
                  isClearable
                  options={genresOptions}
                  value={genre}
                  onChange={(newValue) => setGenre(newValue as Option)}
                  className={`${errors.genre ? "border-red-500" : ""}`}
                />
                {errors.genre && <p className="text-red-500 text-xs mt-1">{errors.genre}</p>}
              </div>

              {/* Source Energie */}
              <div>
                <label className="block text-sm font-medium text-gray-700">Source Energie</label>
                <CreatableSelect
                  isClearable
                  options={energiesOptions}
                  value={sourceEnergie}
                  onChange={(newValue) => setSourceEnergie(newValue as Option)}
                  className={`${errors.sourceEnergie ? "border-red-500" : ""}`}
                />
                {errors.sourceEnergie && <p className="text-red-500 text-xs mt-1">{errors.sourceEnergie}</p>}
              </div>

              {/* Marque */}
              <div>
                <label className="block text-sm font-medium text-gray-700">Marque</label>
                <CreatableSelect
                  isClearable
                  options={marquesOptions}
                  value={marque}
                  onChange={(newValue) => setMarque(newValue as Option)}
                  className={`${errors.marque ? "border-red-500" : ""}`}
                />
                {errors.marque && <p className="text-red-500 text-xs mt-1">{errors.marque}</p>}
              </div>

              {/* Carrosserie */}
              <div>
                <label className="block text-sm font-medium text-gray-700">Carrosserie</label>
                <CreatableSelect
                  isClearable
                  options={carrosseriesOptions}
                  value={carrosserie}
                  onChange={(newValue) => setCarrosserie(newValue as Option)}
                  className={`${errors.carrosserie ? "border-red-500" : ""}`}
                />
                {errors.carrosserie && <p className="text-red-500 text-xs mt-1">{errors.carrosserie}</p>}
              </div>

              {/* Lot */}
              <div>
                <label className="block text-sm font-medium text-gray-700">Lot</label>
                <CreatableSelect
                  isClearable
                  options={lotsOptions}
                  value={lot}
                  onChange={(newValue) => setLot(newValue as Option)}
                  className={`${errors.lot ? "border-red-500" : ""}`}
                />
                {errors.lot && <p className="text-red-500 text-xs mt-1">{errors.lot}</p>}
              </div>

              {/* Bouton Submit */}
              <div className="col-span-2 flex justify-end space-x-2 mt-4">
                <button
                  type="button"
                  onClick={fermer}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
                >
                  Annuler
                </button>
                <button
                    type="submit"
                    disabled={!isFormValid}
                    className={`px-4 py-2 rounded-lg text-white ${
                      isFormValid ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-400 cursor-not-allowed"
                    } flex items-center justify-center`}
                >
                  {!isFormValid && (
                    <svg className="animate-spin h-4 w-4 mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
                    </svg>
                  )}
                  {vehicleToEdit ? "Modifier" : "Ajouter"}
                </button>
              </div>
            </form>
          </div>
        </div>
    </div>
  );
}
