import { LogEntry } from "./entities";
export interface ParcelResult {
  address: string;
  lat: number;
  lon: number;
  arcgisData: any;
  formatted: {
    owner?: string;
    parcelId?: string;
    assessedValue?: string;
    yearBuilt?: string;
  };
}
export async function fetchParcel(
  address: string, 
  log: (entry: Omit<LogEntry, 'timestamp'>) => void
): Promise<ParcelResult> {
  const start = Date.now();
  // 1. Geocoding via Nominatim
  log({ level: 'INFO', message: `Geocoding address: ${address}` });
  const geoStart = Date.now();
  const geoRes = await fetch(
    `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(address)}&format=json&limit=1`,
    { headers: { 'User-Agent': 'ParcelScope/1.0 (Cloudflare Worker)' } }
  );
  if (!geoRes.ok) {
    log({ level: 'ERROR', message: `Geocoding failed: ${geoRes.statusText}` });
    throw new Error("Geocoding service unavailable");
  }
  const geoData = await geoRes.json() as any[];
  if (!geoData || geoData.length === 0) {
    log({ level: 'WARN', message: "No coordinates found for address" });
    throw new Error("Address not found");
  }
  const { lat, lon, display_name } = geoData[0];
  log({ level: 'INFO', message: `Found coordinates: ${lat}, ${lon}`, duration: Date.now() - geoStart });
  // 2. ArcGIS Spatial Query
  // Note: Using a public ArcGIS FeatureServer (example: US parcel data)
  // In a real app, this URL would be dynamic or configured.
  log({ level: 'INFO', message: "Querying ArcGIS FeatureServer..." });
  const arcStart = Date.now();
  // Example ArcGIS Server (Commonly used public data source for demonstration)
  const ARCGIS_URL = `https://services.arcgis.com/P3ePLMYs2RVChqxy/arcgis/rest/services/USA_Parcels/FeatureServer/0/query`;
  const params = new URLSearchParams({
    where: '1=1',
    geometry: `${lon},${lat}`,
    geometryType: 'esriGeometryPoint',
    spatialRel: 'esriSpatialRelIntersects',
    outFields: '*',
    returnGeometry: 'false',
    f: 'json',
    inSR: '4326'
  });
  const arcRes = await fetch(`${ARCGIS_URL}?${params.toString()}`);
  if (!arcRes.ok) {
    log({ level: 'ERROR', message: "ArcGIS query failed" });
    throw new Error("Property database unavailable");
  }
  const arcData = await arcRes.json() as any;
  const feature = arcData.features?.[0]?.attributes || {};
  log({ level: 'INFO', message: "ArcGIS data retrieved", duration: Date.now() - arcStart });
  return {
    address: display_name,
    lat: parseFloat(lat),
    lon: parseFloat(lon),
    arcgisData: arcData,
    formatted: {
      owner: feature.OWNERNME1 || feature.OWNER_NAME || "Unknown",
      parcelId: feature.PARCELID || feature.PIN || "N/A",
      assessedValue: feature.AV_TOTAL ? `$${Number(feature.AV_TOTAL).toLocaleString()}` : "N/A",
      yearBuilt: feature.Y_BUILT || feature.YEAR_BUILT || "N/A"
    }
  };
}