import points from "@/data/countries.json";
import { databaseConfigured, db } from "./supabase";

// [ISO country code, x, y] on a 1000 x 500 world map. One point per country: nothing more precise.
export const countryPoints = points as [string, number, number][];
export const fanMapConfigured = databaseConfigured;

export function countryName(code: string, locale: string) {
  return new Intl.DisplayNames([locale], { type: "region" }).of(code) ?? code;
}

export async function fanTotals(): Promise<{ country: string; total: number }[]> {
  if (!databaseConfigured()) return [];
  try {
    const response = await db("fan_country_totals?select=country,total", { next: { revalidate: 60 } });
    return response.ok ? await response.json() : [];
  } catch {
    return [];
  }
}

export async function saveFan(country: string) {
  try {
    return (await db("fan_countries", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify({ country }) })).ok;
  } catch {
    return false;
  }
}
