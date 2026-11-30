import fs from "node:fs";
import path from "node:path";

const TAXONOMY_DIR = path.join(process.cwd(), "content", "taxonomy");

export type Sector = { code: string; name: string; label: string };
export type Industry = { name: string; naics: string; sector: Sector };

// NAICS splits a few sectors across several 2-digit codes; merge them.
const SECTOR_MERGE: Record<string, string> = {
  "31": "31-33",
  "32": "31-33",
  "33": "31-33",
  "44": "44-45",
  "45": "44-45",
  "48": "48-49",
  "49": "48-49",
};

// Short display labels for the long official NAICS sector names.
const SECTOR_LABELS: Record<string, string> = {
  "11": "Agriculture",
  "21": "Mining, Oil & Gas",
  "22": "Utilities",
  "23": "Construction",
  "31-33": "Manufacturing",
  "42": "Wholesale Trade",
  "44-45": "Retail",
  "48-49": "Transportation & Logistics",
  "51": "Media, Software & Telecom",
  "52": "Finance & Insurance",
  "53": "Real Estate",
  "54": "Professional Services",
  "55": "Corporate Management",
  "56": "Business Support Services",
  "61": "Education",
  "62": "Healthcare",
  "71": "Arts, Entertainment & Sports",
  "72": "Hospitality & Food Service",
  "81": "Automotive & Personal Services",
  "92": "Public Administration",
};

/** Minimal CSV parser (handles quoted fields with commas and "" escapes). */
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      if (row.some((f) => f !== "")) rows.push(row);
      row = [];
      field = "";
    } else field += ch;
  }
  row.push(field);
  if (row.some((f) => f !== "")) rows.push(row);
  return rows;
}

let industriesCache: Map<string, Industry> | null = null;

export function getIndustryIndex(): Map<string, Industry> {
  if (industriesCache) return industriesCache;
  const raw = fs.readFileSync(path.join(TAXONOMY_DIR, "naics-industries.csv"), "utf8");
  const [header, ...rows] = parseCsv(raw.replace(/^﻿/, ""));
  const col = (name: string) => header.indexOf(name);
  const [iSector, iSectorName, iNaics, iIndustry] = [
    col("sector_code"),
    col("sector_name"),
    col("naics_code"),
    col("industry"),
  ];
  const index = new Map<string, Industry>();
  for (const r of rows) {
    const code = SECTOR_MERGE[r[iSector]] ?? r[iSector];
    index.set(r[iIndustry].trim(), {
      name: r[iIndustry].trim(),
      naics: r[iNaics],
      sector: { code, name: r[iSectorName], label: SECTOR_LABELS[code] ?? r[iSectorName] },
    });
  }
  industriesCache = index;
  return index;
}
