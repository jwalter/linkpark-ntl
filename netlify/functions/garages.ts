import { garages, type GarageData } from "../../src/garages";

// The upstream API returns every parking in the region (about 600, 80 kB
// compressed). This function passes on only the fields of the garages the
// page shows, which is well under 1 kB.
const UPSTREAM = "https://api.dukaten.parkknowit.com/api/parkings";

type ApiParking = {
  id: string;
  information?: string;
  vehicleSpaces?: { total?: number; available?: number };
};

export default async (): Promise<Response> => {
  const upstream = await fetch(UPSTREAM);
  if (!upstream.ok) {
    return new Response(`Upstream responded ${upstream.status}`, { status: 502 });
  }
  const list: ApiParking[] = await upstream.json();
  const byId = new Map(list.map((p) => [p.id, p]));

  const body: GarageData[] = garages.map(({ id }) => {
    const p = byId.get(id);
    return {
      id,
      available: p?.vehicleSpaces?.available,
      total: p?.vehicleSpaces?.total,
      information: p?.information,
    };
  });

  return Response.json(body, {
    headers: {
      // The upstream API refreshes every two minutes, so a shared one-minute
      // cache keeps the numbers fresh while calling it at most once a minute
      "Cache-Control": "public, max-age=60",
      "Netlify-CDN-Cache-Control": "public, durable, max-age=60, stale-while-revalidate=60",
    },
  });
};

export const config = { path: "/api/garages" };
