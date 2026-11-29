// Garages to show, in display order. Ids from https://api.dukaten.parkknowit.com/api/parkings
export const garages = [
  { id: "1e85f8c3-9a8e-467f-b707-8aa6a545153d", name: "Akilles" },
  { id: "749ab95d-a158-4c2f-a492-c8586f3c251e", name: "Baggen" },
  { id: "3ff522e4-30e0-4ac9-9dd5-8ad0626b56e0", name: "Detektiven" },
  { id: "03c7ab59-459d-43e8-b2ce-a1b62a3b3b88", name: "Druvan" },
  { id: "28b28b54-506a-4ec3-a5a1-7ebc2b7cae4d", name: "Tinnis" },
  { id: "bca0fcd0-5f1b-41fc-9501-f03aed7e045c", name: "Källaren" },
];

/** What /api/garages returns for each garage */
export type GarageData = {
  id: string;
  available?: number;
  total?: number;
  information?: string;
};
