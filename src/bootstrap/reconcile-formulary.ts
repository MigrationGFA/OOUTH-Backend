import { inflateRawSync } from "node:zlib";
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { PrismaClient } from "@prisma/client";
import { writeAudit } from "../lib/audit";
import { medicineCatalog } from "./medicine-catalog";

type Population = "adult" | "paediatric";

type GenericRow = {
  catalogueId: string;
  name: string;
  synonyms: string;
  therapeuticClass: string;
  strengths: string;
  forms: string;
  routes: string;
  population: Population;
  status: string;
  safetyFlags: string;
  aware: string;
  notes: string;
};

type Presentation = {
  population: Population;
  catalogueId: string;
  name: string;
  form: string;
  strength: string;
  route: string;
  uncertain: boolean;
  ambiguousRoute: boolean;
  status: string;
  safetyFlags: string;
  category: string;
  aware: string;
  synonyms: string;
  notes: string;
};

type InsertRow = {
  code: string;
  name: string;
  category: string;
  form: string;
  strength: string;
  route: string;
  aware: string;
  safetyNote: string;
  ingredients: string;
  approval: "approved" | "pending";
  population: string;
};

type Existing = {
  code: string;
  name: string;
  form: string;
  strength: string;
  route: string;
  source: "seed" | "database";
};

const workbookPath = process.env.FORMULARY_WORKBOOK
  ?? "C:\\Users\\ADMIN\\Downloads\\EMR_Full_Formulary_Nigeria_Cursor.xlsx";

const formHints = [
  "powder for oral", "powder for injection", "oral liquid", "oral solution", "oral suspension",
  "nebuliser", "nebulizer", "inhaler", "infusion", "injection", "suppository", "capsule", "tablet",
  "cream", "ointment", "pessary", "sachet", "drops", "gel", "patch", "medical gas", "inhalation",
  "emulsion", "solution", "lotion", "spray", "powder",
];

function unique(values: string[]) {
  return [...new Set(values.filter(Boolean))];
}

function decodeXml(value: string) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, "\"")
    .replace(/&apos;/g, "'");
}

function unzip(data: Buffer) {
  let end = -1;
  const min = Math.max(0, data.length - 22 - 0xffff);
  for (let index = data.length - 22; index >= min; index -= 1) {
    if (data.readUInt32LE(index) === 0x06054b50) {
      end = index;
      break;
    }
  }
  if (end < 0) throw new Error("The workbook is not a readable spreadsheet.");
  const count = data.readUInt16LE(end + 10);
  let pointer = data.readUInt32LE(end + 16);
  const files = new Map<string, Buffer>();
  for (let index = 0; index < count; index += 1) {
    if (data.readUInt32LE(pointer) !== 0x02014b50) throw new Error("The workbook archive could not be read.");
    const method = data.readUInt16LE(pointer + 10);
    const compressedSize = data.readUInt32LE(pointer + 20);
    const nameLength = data.readUInt16LE(pointer + 28);
    const extraLength = data.readUInt16LE(pointer + 30);
    const commentLength = data.readUInt16LE(pointer + 32);
    const localOffset = data.readUInt32LE(pointer + 42);
    const name = data.subarray(pointer + 46, pointer + 46 + nameLength).toString("utf8");
    pointer += 46 + nameLength + extraLength + commentLength;
    const localNameLength = data.readUInt16LE(localOffset + 26);
    const localExtraLength = data.readUInt16LE(localOffset + 28);
    const start = localOffset + 30 + localNameLength + localExtraLength;
    const compressed = data.subarray(start, start + compressedSize);
    files.set(name.replace(/^\//, ""), method === 0 ? Buffer.from(compressed) : inflateRawSync(compressed));
  }
  return files;
}

function sharedStrings(xml: string) {
  return xml.split(/<(?:[\w]+:)?si\b/).slice(1).map((block) => (
    [...block.matchAll(/<(?:[\w]+:)?t[^>]*>([\s\S]*?)<\/(?:[\w]+:)?t>/g)].map((match) => decodeXml(match[1] ?? "")).join("")
  ));
}

function columnIndex(ref: string) {
  let index = 0;
  for (const char of ref) index = index * 26 + char.charCodeAt(0) - 64;
  return index - 1;
}

function sheetRows(xml: string, strings: string[]) {
  const rows: string[][] = [];
  for (const rowXml of xml.split(/<(?:[\w]+:)?row\b/).slice(1)) {
    const cells: string[] = [];
    for (const cell of rowXml.matchAll(/<(?:[\w]+:)?c\b([^>/]*)(?:\/>|>([\s\S]*?)<\/(?:[\w]+:)?c>)/g)) {
      const attrs = cell[1] ?? "";
      const body = cell[2] ?? "";
      const ref = /r="([A-Z]+)/.exec(attrs)?.[1] ?? "";
      const column = ref ? columnIndex(ref) : cells.length;
      const type = /t="([^"]+)"/.exec(attrs)?.[1];
      const raw = decodeXml(/<(?:[\w]+:)?v>([\s\S]*?)<\/(?:[\w]+:)?v>/.exec(body)?.[1] ?? "");
      let value = raw;
      if (type === "s") value = strings[Number(raw)] ?? "";
      else if (type === "inlineStr") {
        value = [...body.matchAll(/<(?:[\w]+:)?t[^>]*>([\s\S]*?)<\/(?:[\w]+:)?t>/g)].map((match) => decodeXml(match[1] ?? "")).join("");
      }
      while (cells.length < column) cells.push("");
      cells[column] = value;
    }
    if (cells.some((item) => item.trim())) rows.push(cells);
  }
  return rows;
}

function workbookSheets(file: Buffer) {
  const files = unzip(file);
  const workbook = files.get("xl/workbook.xml")?.toString("utf8") ?? "";
  const rels = files.get("xl/_rels/workbook.xml.rels")?.toString("utf8") ?? "";
  const targets = new Map<string, string>();
  for (const rel of rels.matchAll(/<Relationship\b([^>]+)>/g)) {
    const id = /Id="([^"]+)"/.exec(rel[1] ?? "")?.[1];
    const target = /Target="([^"]+)"/.exec(rel[1] ?? "")?.[1];
    if (!id || !target) continue;
    const path = target.replace(/^\//, "");
    targets.set(id, path.startsWith("xl/") ? path : `xl/${path}`);
  }
  const strings = sharedStrings(files.get("xl/sharedStrings.xml")?.toString("utf8") ?? "");
  const sheets = new Map<string, string[][]>();
  for (const sheet of workbook.matchAll(/<(?:[\w]+:)?sheet\b([^>]+)>/g)) {
    const name = /name="([^"]+)"/.exec(sheet[1] ?? "")?.[1];
    const id = /r:id="([^"]+)"/.exec(sheet[1] ?? "")?.[1];
    const path = id ? targets.get(id) : undefined;
    const xml = path ? files.get(path)?.toString("utf8") : undefined;
    if (name && xml) sheets.set(name, sheetRows(xml, strings));
  }
  return sheets;
}

function headerIndex(row: string[]) {
  const index = new Map<string, number>();
  row.forEach((cell, position) => index.set(cell.trim(), position));
  return index;
}

function cell(row: string[], index: Map<string, number>, name: string) {
  const position = index.get(name);
  return position === undefined ? "" : row[position] ?? "";
}

function genericsFromSheet(rows: string[][], population: Population): GenericRow[] {
  const headerAt = rows.findIndex((row) => row.includes("catalogue_id") && row.includes("generic_name"));
  if (headerAt < 0) return [];
  const index = headerIndex(rows[headerAt] ?? []);
  return rows.slice(headerAt + 1).map((row) => ({
    catalogueId: cell(row, index, "catalogue_id"),
    name: cell(row, index, "generic_name"),
    synonyms: cell(row, index, "search_synonyms"),
    therapeuticClass: cell(row, index, "therapeutic_class"),
    strengths: cell(row, index, "strengths_concentrations"),
    forms: cell(row, index, "dosage_forms"),
    routes: cell(row, index, "routes"),
    population,
    status: cell(row, index, "formulary_status"),
    safetyFlags: cell(row, index, "safety_flags"),
    aware: cell(row, index, "aware_category"),
    notes: cell(row, index, "clinical_notes"),
  })).filter((row) => row.catalogueId && row.name);
}

function jsonGenerics(value: unknown): GenericRow[] | null {
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  const source = record.catalogues && typeof record.catalogues === "object" ? record.catalogues as Record<string, unknown> : record;
  const adult = Array.isArray(source.adult) ? source.adult : Array.isArray(source.adults) ? source.adults : null;
  const paediatric = Array.isArray(source.paediatric) ? source.paediatric : Array.isArray(source.pediatric) ? source.pediatric : null;
  if (!adult || !paediatric) return null;
  const mapRow = (item: unknown, population: Population): GenericRow | null => {
    if (!item || typeof item !== "object") return null;
    const row = item as Record<string, unknown>;
    const text = (name: string) => String(row[name] ?? "");
    const name = text("generic_name") || text("name");
    const catalogueId = text("catalogue_id") || text("id");
    if (!name || !catalogueId) return null;
    return {
      catalogueId,
      name,
      synonyms: text("search_synonyms"),
      therapeuticClass: text("therapeutic_class"),
      strengths: text("strengths_concentrations"),
      forms: text("dosage_forms"),
      routes: text("routes"),
      population,
      status: text("formulary_status"),
      safetyFlags: text("safety_flags"),
      aware: text("aware_category"),
      notes: text("clinical_notes"),
    };
  };
  return [
    ...adult.map((item) => mapRow(item, "adult")),
    ...paediatric.map((item) => mapRow(item, "paediatric")),
  ].filter((row): row is GenericRow => Boolean(row));
}

function findJson(workbook: string) {
  if (process.env.FORMULARY_JSON && existsSync(process.env.FORMULARY_JSON)) return process.env.FORMULARY_JSON;
  const folder = dirname(workbook);
  if (!existsSync(folder)) return "";
  return readdirSync(folder).find((name) => /formulary.*\.json$/i.test(name) && !name.startsWith("~$"))
    ? resolve(folder, readdirSync(folder).find((name) => /formulary.*\.json$/i.test(name)) ?? "")
    : "";
}

function legacyAliasLines(path: string) {
  if (!existsSync(path)) return [];
  const rows = workbookSheets(readFileSync(path)).get("Legacy Reconciliation") ?? [];
  const headerAt = rows.findIndex((row) => row.includes("recommended_action"));
  if (headerAt < 0) return [];
  const index = headerIndex(rows[headerAt] ?? []);
  const lines: string[] = [];
  for (const row of rows.slice(headerAt + 1)) {
    const action = cell(row, index, "recommended_action");
    const name = cell(row, index, "previous_catalogue_name") || cell(row, index, "matched_catalogue_names");
    const synonyms = /synonyms?\s+([^.;]+)/i.exec(action)?.[1]?.trim();
    if (name && synonyms) lines.push(`- ${name}: ${synonyms}. From the legacy reconciliation sheet. Not written.`);
  }
  return lines;
}

function loadGenerics() {
  const jsonPath = findJson(workbookPath);
  if (jsonPath) {
    const parsed = jsonGenerics(JSON.parse(readFileSync(jsonPath, "utf8")) as unknown);
    if (parsed) return { rows: parsed, source: `JSON catalogue ${jsonPath}` };
  }
  const sheets = workbookSheets(readFileSync(workbookPath));
  const adult = genericsFromSheet(sheets.get("Adult Formulary") ?? [], "adult");
  const paediatric = genericsFromSheet(sheets.get("Paediatric Formulary") ?? [], "paediatric");
  return { rows: [...adult, ...paediatric], source: `Workbook ${workbookPath}` };
}

function isFormLabel(label: string) {
  if (/^\d/.test(label.trim())) return false;
  const text = label.toLowerCase();
  return formHints.some((hint) => text.includes(hint));
}

function splitForms(label: string) {
  if (/bag\/bottle/i.test(label)) return [label.trim()];
  const parts = label.split("/").map((part) => part.trim()).filter(Boolean);
  if (parts.length > 1 && parts.every((part) => isFormLabel(part))) return parts;
  return [label.trim()];
}

function splitStrengthList(value: string) {
  const clauses = value.split(/\s+and\s+/i);
  const pieces = (clauses.length > 1 && clauses.every((clause) => /\d/.test(clause)) ? clauses : [value]).flatMap((clause) => clause.split(/,(?=\s*\d)/));
  const strengths: string[] = [];
  let current = "";
  for (const piece of pieces) {
    const text = piece.trim();
    if (!text) continue;
    if (current && /^\d{3}\b/.test(text) && /\d$/.test(current)) {
      current = `${current},${text}`;
      continue;
    }
    if (current) strengths.push(current);
    current = text;
  }
  if (current) strengths.push(current);
  return strengths;
}

const leadingForms = [
  "powder for oral liquid", "powder for oral solution", "powder for injection", "dispersible tablet",
  "oral suspension", "oral solution", "oral liquid", "nebuliser solution", "nebulizer solution",
  "metered-dose inhaler", "injection vial", "capsule/tablet", "modified-release tablet",
  "infusion bag/bottle", "infusion", "injection", "suppository", "capsule", "tablet", "inhaler",
  "cream", "ointment", "pessary", "medical gas", "inhalation liquid", "solution",
];

function peelLeadingForm(value: string) {
  const lower = value.toLowerCase();
  const label = [...leadingForms].sort((left, right) => right.length - left.length).find((item) => {
    if (!lower.startsWith(item)) return false;
    const next = lower.slice(item.length);
    return /^(?:e?s)?(?:[\s:/-]|$)/.test(next);
  });
  if (!label) return null;
  return { forms: splitForms(value.slice(0, label.length)), rest: value.slice(label.length).replace(/^[:\s-]+/, "").trim() };
}

function canonicalForm(form: string) {
  const text = form.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  if (/modified release|prolonged release|slow release|gastro resistant/.test(text)) {
    return /capsule/.test(text) ? "modified-release capsule" : "modified-release tablet";
  }
  if (/injection/.test(text)) return "injection";
  if (/powder for oral|oral liquid|oral suspension|oral solution|suspension|syrup/.test(text)) return "oral liquid";
  if (/infusion/.test(text)) return "infusion";
  if (/nebul/.test(text)) return "nebuliser solution";
  if (/inhaler|metered dose/.test(text)) return "inhaler";
  if (/suppository/.test(text)) return "suppository";
  if (/capsule/.test(text)) return "capsule";
  if (/tablet/.test(text)) return "tablet";
  if (/cream/.test(text)) return "cream";
  if (/ointment/.test(text)) return "ointment";
  if (/pessary/.test(text)) return "pessary";
  if (/medical gas/.test(text)) return "medical gas";
  if (/inhalation liquid|volatile/.test(text)) return "inhalation liquid";
  if (/drop/.test(text)) return "drops";
  if (/gel/.test(text)) return "gel";
  if (/patch/.test(text)) return "patch";
  if (/sachet|powder for oral solution|oral rehydration/.test(text)) return "powder";
  if (/solution/.test(text)) return "solution";
  return text || "unspecified";
}

function formKeys(form: string) {
  const canonical = canonicalForm(form);
  const keys = [canonical];
  if (canonical.includes("injection")) keys.push("injection");
  if (canonical.includes("infusion")) keys.push("infusion");
  return unique(keys);
}

function displayForm(form: string) {
  const canonical = canonicalForm(form);
  return canonical.replace(/(^|[\s-])([a-z])/g, (_match, boundary: string, letter: string) => `${boundary}${letter.toUpperCase()}`);
}

function uncertainStrength(strength: string) {
  return !strength.trim()
    || /verify|varies|confirm|configure|must be|common presentation|see antibacterial|per product|per approved|stock/i.test(strength)
    || !/\d|%/.test(strength);
}

function cleanStrength(strength: string) {
  return strength
    .replace(/\s+-\s+verify.*$/i, "")
    .replace(/\s+must be configured.*$/i, "")
    .replace(/^(injections?|infusions?|tablets?|capsules?|solutions?)\s+/i, "")
    .replace(/\s+(infusions?|solutions?|injections?)$/i, "")
    .trim();
}

function noteOnly(strength: string) {
  return !/\d|%/.test(strength)
    || /common pack|configure|exact container|record manufacturer|presentations per|per national|per neml|weight\/brand|varies by licensed|other forms listed/i.test(strength);
}

function parseRoutes(value: string) {
  const found: string[] = [];
  for (const part of value.split(/[;|]/)) {
    const text = part.toLowerCase();
    if (/iv\s*\/\s*im|intravenous or intramuscular/.test(text)) found.push("intravenous or intramuscular");
    else if (/\biv\b|intravenous/.test(text)) found.push("intravenous");
    else if (/\bim\b|intramuscular/.test(text)) found.push("intramuscular");
    else if (/subcut|\bsc\b/.test(text)) found.push("subcutaneous");
    else if (/oral|\bpo\b/.test(text)) found.push("oral");
    else if (/rectal/.test(text)) found.push("rectal");
    else if (/inhal/.test(text)) found.push("inhaled");
    else if (/topical|cutaneous/.test(text)) found.push("topical");
    else if (/vaginal/.test(text)) found.push("vaginal");
    else if (/sublingual/.test(text)) found.push("sublingual");
  }
  return unique(found);
}

function displayRoute(route: string) {
  if (!route) return "";
  if (route === "intravenous or intramuscular") return "Intravenous or intramuscular";
  return route.charAt(0).toUpperCase() + route.slice(1);
}

function formKind(form: string) {
  const canonical = canonicalForm(form);
  if (canonical === "suppository") return "rectal";
  if (canonical === "pessary") return "vaginal";
  if (["cream", "ointment", "gel", "patch", "lotion"].includes(canonical)) return "topical";
  if (canonical === "inhaler" || canonical === "nebuliser solution" || canonical === "inhalation liquid" || canonical === "medical gas") return "inhaled";
  if (canonical === "infusion") return "infusion";
  if (canonical.includes("injection")) return "injection";
  if (["tablet", "capsule", "oral liquid", "powder", "drops", "modified-release tablet", "modified-release capsule"].includes(canonical)) return "oral";
  return "other";
}

function routeFor(form: string, routes: string[]) {
  const kind = formKind(form);
  const expected: Record<string, string[]> = {
    oral: ["oral"],
    rectal: ["rectal"],
    topical: ["topical"],
    inhaled: ["inhaled"],
    infusion: ["intravenous"],
    vaginal: ["vaginal"],
    injection: ["intravenous", "intramuscular", "subcutaneous", "intravenous or intramuscular"],
  };
  const allowed = expected[kind] ?? [];
  const hits = routes.filter((route) => allowed.includes(route));
  if (routes.length <= 1 && hits.length <= 1) {
    const route = hits[0] ?? routes[0] ?? (allowed.length === 1 ? allowed[0] : "");
    return { route: displayRoute(route), ambiguous: false };
  }
  if (hits.length === 1) return { route: displayRoute(hits[0]), ambiguous: false };
  if (kind === "injection" && (routes.includes("intravenous or intramuscular") || (routes.includes("intravenous") && routes.includes("intramuscular")))) {
    return { route: "Intravenous or intramuscular", ambiguous: true };
  }
  if (hits.length === 0 && routes.length === 1) return { route: displayRoute(routes[0]), ambiguous: false };
  return { route: unique(hits.length ? hits : routes).map(displayRoute).join(" or "), ambiguous: routes.length > 1 };
}

function fallbackForms(value: string) {
  const first = value.split(/\s+\|\s+/)[0] ?? "";
  return unique(first.split(";").flatMap((part) => splitForms(part)).filter(isFormLabel).map((form) => form.trim()));
}

function pushDrafts(drafts: Array<{ form: string; strength: string; uncertain: boolean; unpaired: boolean }>, forms: string[], strengths: string[], unpaired: boolean) {
  for (const form of forms) {
    for (const strength of strengths) drafts.push({ form, strength, uncertain: uncertainStrength(strength), unpaired });
  }
}

function draftsFromSide(text: string, forms: string[]) {
  const bits = text.split(";").map((bit) => bit.trim()).filter(Boolean);
  const drafts: Array<{ form: string; strength: string; uncertain: boolean; unpaired: boolean }> = [];
  let current: string[] | null = null;
  for (const bit of bits) {
    const colon = bit.indexOf(":");
    if (colon > 0 && colon < 60 && isFormLabel(bit.slice(0, colon))) {
      current = splitForms(bit.slice(0, colon));
      const rest = bit.slice(colon + 1).trim();
      pushDrafts(drafts, current, rest ? splitStrengthList(rest) : [""], false);
      continue;
    }
    const peeled = peelLeadingForm(bit);
    if (peeled) {
      current = peeled.forms;
      pushDrafts(drafts, current, peeled.rest ? splitStrengthList(peeled.rest) : [""], false);
      continue;
    }
    if (current && (looksLikeStrength(bit) || uncertainStrength(bit))) {
      pushDrafts(drafts, current, splitStrengthList(bit), false);
      continue;
    }
    const loose = splitStrengthList(bit).filter((strength) => looksLikeStrength(strength) || uncertainStrength(strength));
    if (loose.length > 1 || (loose.length === 1 && looksLikeStrength(loose[0] ?? ""))) {
      const kinds = unique((forms.length ? forms : ["Unspecified"]).map(formKind));
      const chosen = kinds.length > 1
        ? (forms.some((form) => formKind(form) === "infusion") ? forms.filter((form) => formKind(form) === "infusion") : [forms[0] ?? "Unspecified"])
        : (forms.length ? forms : ["Unspecified"]);
      pushDrafts(drafts, chosen, loose, kinds.length > 1);
      if (kinds.length > 1) drafts.push({ form: "Unspecified", strength: `Other forms listed without separate strengths: ${forms.join("; ")}`, uncertain: true, unpaired: true });
      continue;
    }
    drafts.push({ form: forms[0] ?? "Unspecified", strength: bit, uncertain: true, unpaired: false });
  }
  return drafts;
}

function looksLikeStrength(value: string) {
  return /\d|%/.test(value);
}

function presentationsFor(row: GenericRow): Presentation[] {
  const forms = fallbackForms(row.forms);
  const routes = parseRoutes(row.routes);
  const sides = row.strengths.split(/\s+\|\s+/).map((side) => side.trim()).filter(Boolean);
  let drafts = sides.flatMap((side) => draftsFromSide(side, forms));
  if (drafts.length === 0) {
    drafts.push({ form: forms[0] ?? "Unspecified", strength: row.strengths.trim(), uncertain: true, unpaired: true });
  }
  const seen = new Set<string>();
  const presentations: Presentation[] = [];
  for (const draft of drafts) {
    const strength = cleanStrength(draft.strength) || draft.strength.trim();
    const paired = routeFor(draft.form, routes);
    const key = `${canonicalForm(draft.form)}|${strengthKeys(strength).join(",")}`;
    if (seen.has(key)) continue;
    seen.add(key);
    presentations.push({
      population: row.population,
      catalogueId: row.catalogueId,
      name: row.name,
      form: displayForm(draft.form),
      strength,
      route: paired.route,
      uncertain: draft.uncertain || draft.unpaired || uncertainStrength(strength),
      ambiguousRoute: paired.ambiguous || draft.unpaired,
      status: row.status,
      safetyFlags: row.safetyFlags,
      category: row.therapeuticClass || "Formulary",
      aware: row.aware,
      synonyms: row.synonyms,
      notes: row.notes,
    });
  }
  if (presentations.length === 0) {
    presentations.push({
      population: row.population,
      catalogueId: row.catalogueId,
      name: row.name,
      form: displayForm(forms[0] ?? "Unspecified"),
      strength: row.strengths.trim(),
      route: "",
      uncertain: true,
      ambiguousRoute: true,
      status: row.status,
      safetyFlags: row.safetyFlags,
      category: row.therapeuticClass || "Formulary",
      aware: row.aware,
      synonyms: row.synonyms,
      notes: row.notes,
    });
  }
  return presentations;
}

function namesOf(name: string) {
  const lower = name.toLowerCase().replace(/µg|μg/g, " microgram ");
  const withoutParen = lower.replace(/\([^)]*\)/g, " ");
  const clean = (value: string) => value.replace(/[^a-z0-9+.%]+/g, " ").replace(/\s+/g, " ").trim();
  const variants = unique([clean(lower), clean(withoutParen)]);
  const stripped = variants.map((value) => value.replace(/(\d+(?:\.\d+)?\s*(?:%|mg|g|microgram|ml|mmol|iu|units?)(?:\s*\/\s*\d+(?:\.\d+)?\s*(?:ml|l|g))?)+$/i, "").trim());
  return unique([...variants, ...stripped].map(sortIngredients));
}

function sortIngredients(value: string) {
  if (!value.includes("+") && !/\band\b/.test(value)) return value;
  return value.split(/\s+\+\s+|\s+and\s+/).map((part) => part.trim()).filter(Boolean).sort().join(" + ");
}

function strengthKeys(strength: string) {
  let text = strength.toLowerCase().replace(/µg|μg/g, "microgram");
  text = text.replace(/(\d),(\d{3})\b/g, "$1$2");
  text = text.replace(/microgrammes?/g, "microgram").replace(/mcg/g, "microgram");
  text = text.replace(/milligrammes?/g, "mg").replace(/millilitres?/g, "ml").replace(/\bmls?\b/g, "ml");
  text = text.replace(/grammes?\b/g, "g");
  text = text.replace(/\([^)]*\)/g, "");
  const compact = text.replace(/[^a-z0-9.%+/]+/g, "").replace(/per(\d+(?:\.\d+)?ml)/g, "/$1");
  const ratio = compact.replace(/(\d+(?:\.\d+)?)(mg|g|microgram|ml)?\/(\d+(?:\.\d+)?)(mg|g|microgram|ml)/g, (_match, left: string, leftUnit: string | undefined, right: string, rightUnit: string) => `${left}${leftUnit || rightUnit}+${right}${rightUnit}`);
  let withoutPack = ratio.replace(/in\d+(?:\.\d+)?ml$/, "");
  let previous = "";
  while (withoutPack !== previous) {
    previous = withoutPack;
    withoutPack = withoutPack.replace(/\/?(?:vial|pen|cartridge|prefilled)$/g, "");
  }
  return unique([compact, ratio, withoutPack]);
}

function releaseOf(form: string) {
  return canonicalForm(form).startsWith("modified-release") ? "modified-release" : "";
}

function codeFor(name: string, form: string, strength: string) {
  const generic = name.replace(/[^a-zA-Z]+/g, "").slice(0, 12).toUpperCase();
  const dosageForm = form.replace(/[^a-zA-Z]+/g, "").slice(0, 4).toUpperCase();
  const amount = strength.replace(/[^a-zA-Z0-9]+/g, "").toUpperCase().slice(0, 18);
  return `${generic}-${dosageForm}-${amount}`.slice(0, 48);
}

function insertFrom(item: Presentation, code: string, pending: boolean): InsertRow {
  const marker = pending ? "[formulary-pending]" : "[formulary-approved]";
  const detail = [item.safetyFlags, item.status, item.population === "paediatric" ? "Paediatric presentation." : "Adult presentation.", item.synonyms ? `Also known as ${item.synonyms}.` : "", item.notes].map((part) => part.trim()).filter(Boolean).join(" ");
  return {
    code,
    name: item.name,
    category: item.category || "Formulary",
    form: item.form,
    strength: item.strength,
    route: item.route,
    aware: item.aware,
    safetyNote: `${marker} ${detail}`.slice(0, 4000),
    ingredients: "",
    approval: pending ? "pending" : "approved",
    population: item.population,
  };
}

function reviewReasons(item: Presentation) {
  const reasons: string[] = [];
  if (item.uncertain) reasons.push("Uncertain or blank strength");
  if (item.ambiguousRoute) reasons.push("Route could not be paired to one form");
  if (/verify|candidate|restricted|specialist|complementary/i.test(item.status)) reasons.push(`Formulary status: ${item.status}`);
  if (/high-alert|cytotoxic|vaccine|specialist/i.test(item.safetyFlags)) reasons.push(`Safety flag: ${item.safetyFlags}`);
  return reasons;
}

function loadDatabaseUrl() {
  if (process.env.DATABASE_URL) return;
  const path = resolve(process.cwd(), ".env");
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
    const match = /^DATABASE_URL=(.*)$/.exec(line.trim());
    if (!match) continue;
    let value = match[1].trim();
    if ((value.startsWith("\"") && value.endsWith("\"")) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    process.env.DATABASE_URL = value;
  }
}

function safeError(error: unknown) {
  const code = error && typeof error === "object" && "code" in error && typeof error.code === "string" ? error.code : "";
  const message = error instanceof Error ? error.message : "";
  if (/postgres:\/\/|password|DATABASE_URL|ECONN|P1001|timed out|timeout/i.test(message)) return code ? `the database could not be reached (${code})` : "the database could not be reached";
  const line = message.split("\n")[0]?.replace(/postgres:\/\/\S+/gi, "[redacted]").slice(0, 160);
  return line || code || "unavailable";
}

async function readLiveCatalogue(): Promise<{ rows: Existing[]; note: string }> {
  loadDatabaseUrl();
  const url = process.env.DATABASE_URL;
  if (!url) return { rows: [], note: "No database URL was set. Comparison used the seed catalogue only." };
  const withTimeout = /connect_timeout=/.test(url) ? url : `${url}${url.includes("?") ? "&" : "?"}connect_timeout=5`;
  const prisma = new PrismaClient({ datasources: { db: { url: withTimeout } } });
  try {
    const rows = await Promise.race([
      prisma.catalogMedication.findMany({ select: { code: true, name: true, form: true, strength: true, route: true } }),
      new Promise<never>((_resolve, reject) => setTimeout(() => reject(new Error("timeout")), 12000)),
    ]);
    return { rows: rows.map((row) => ({ ...row, source: "database" as const })), note: `Live catalogue read: ${rows.length} rows. No rows were written.` };
  } catch (error) {
    return { rows: [], note: `Live catalogue was not read (${safeError(error)}). Comparison used the seed catalogue only.` };
  } finally {
    await prisma.$disconnect().catch(() => undefined);
  }
}

function seedCatalogue(): Existing[] {
  return medicineCatalog.map((item) => ({
    code: item.code,
    name: item.name,
    form: item.form,
    strength: item.strength,
    route: item.route,
    source: "seed" as const,
  }));
}

function mergeCatalogues(seed: Existing[], live: Existing[]) {
  const byCode = new Map<string, Existing>();
  for (const row of seed) byCode.set(row.code, row);
  for (const row of live) byCode.set(row.code, row);
  return [...byCode.values()];
}

function overlaps(left: string[], right: string[]) {
  return left.some((item) => right.includes(item));
}

function findExisting(item: Presentation, catalogue: Existing[]) {
  const names = namesOf(item.name);
  const forms = formKeys(item.form);
  const strengths = strengthKeys(item.strength);
  return catalogue.find((row) => overlaps(names, namesOf(row.name)) && overlaps(forms, formKeys(row.form)) && overlaps(strengths, strengthKeys(row.strength)));
}

function identityOf(item: Presentation) {
  const name = namesOf(item.name)[0] ?? item.name.toLowerCase();
  const strength = strengthKeys(item.strength)[0] ?? item.strength.toLowerCase();
  return [item.population, name, canonicalForm(item.form), strength, releaseOf(item.form), item.route.toLowerCase()].join("|");
}

function line(item: Presentation, extra: string) {
  return `- ${item.name} — ${item.form}, ${item.strength || "strength not stated"}${item.route ? `, ${item.route}` : ""}. ${extra}`;
}

function grouped(items: Array<{ item: Presentation; text: string }>) {
  const groups = new Map<string, string[]>();
  for (const entry of items) {
    const key = `${entry.item.population === "adult" ? "Adult" : "Paediatric"} · ${entry.item.name}`;
    groups.set(key, [...(groups.get(key) ?? []), entry.text]);
  }
  return [...groups.entries()].map(([title, rows]) => `### ${title}\n\n${rows.join("\n")}`).join("\n\n");
}

async function main() {
  const loaded = loadGenerics();
  const presentations = loaded.rows.flatMap(presentationsFor);
  const live = await readLiveCatalogue();
  const catalogue = mergeCatalogues(seedCatalogue(), live.rows);
  const existingCodes = new Set(catalogue.map((row) => row.code));
  const usedCodes = new Set<string>();
  const present: Array<{ item: Presentation; text: string }> = [];
  const missing: Array<{ item: Presentation; text: string }> = [];
  const inserts: InsertRow[] = [];
  const queuedIdentity = new Set<string>();
  const review: Array<{ item: Presentation; text: string }> = [];
  const duplicates: string[] = [];
  const seenIdentity = new Map<string, string>();
  const aliasLines: string[] = [];
  const aliasSeen = new Set<string>();

  for (const item of presentations) {
    const identity = identityOf(item);
    const previous = seenIdentity.get(identity);
    if (previous && previous !== item.catalogueId) duplicates.push(`- ${item.name} — ${item.form}, ${item.strength}, ${item.route || "route not stated"} (${item.population}) is listed as ${previous} and ${item.catalogueId}.`);
    else seenIdentity.set(identity, item.catalogueId);

    const match = findExisting(item, catalogue);
    const reasons = reviewReasons(item);
    if (match) {
      present.push({ item, text: line(item, `Existing code \`${match.code}\` (${match.source}). Workbook ${item.catalogueId}. No second row proposed.`) });
      if (reasons.length) review.push({ item, text: line(item, `Existing code \`${match.code}\` left unchanged. ${reasons.join(". ")}.`) });
      const aliasKey = namesOf(item.name)[0] ?? item.catalogueId;
      if (item.synonyms && !aliasSeen.has(aliasKey)) {
        aliasSeen.add(aliasKey);
        const names = namesOf(match.name).join(" ");
        const aliases = item.synonyms.split(/[;,]/).map((alias) => alias.trim()).filter((alias) => alias.length > 1 && !names.includes(alias.toLowerCase()));
        if (aliases.length) aliasLines.push(`- ${match.name} (\`${match.code}\`): ${aliases.join("; ")}. Not written.`);
      }
      continue;
    }

    if (noteOnly(item.strength)) {
      review.push({ item, text: line(item, `Not proposed for import. ${reasons.join(". ") || "The workbook did not give a product strength."}`) });
      continue;
    }
    if (queuedIdentity.has(identity)) continue;
    queuedIdentity.add(identity);

    const base = codeFor(item.name, item.form, item.strength);
    let proposed = base;
    let collided = existingCodes.has(base) || usedCodes.has(base);
    if (collided) {
      const suffix = item.population === "paediatric" ? "-PAED" : "-2";
      proposed = `${base.slice(0, 48 - suffix.length)}${suffix}`;
      let sequence = 3;
      while (existingCodes.has(proposed) || usedCodes.has(proposed)) {
        const mark = `-${sequence}`;
        proposed = `${base.slice(0, 48 - mark.length)}${mark}`;
        sequence += 1;
      }
      duplicates.push(`- Proposed code \`${base}\` for ${item.name}, ${item.form}, ${item.strength} (${item.population}) is already used. The later import would use \`${proposed}\` instead.`);
    }
    usedCodes.add(proposed);
    const pending = reasons.length > 0;
    inserts.push(insertFrom(item, proposed, pending));
    missing.push({ item, text: line(item, `Proposed code \`${proposed}\`. ${pending ? "Pending pharmacist approval, not for prescribing." : "Clear presentation."} Workbook ${item.catalogueId}.`) });
    if (reasons.length) review.push({ item, text: line(item, `Proposed code \`${proposed}\` would stay inactive. ${reasons.join(". ")}.`) });
  }

  const adultPresent = present.filter((entry) => entry.item.population === "adult").length;
  const paediatricPresent = present.length - adultPresent;
  const adultMissing = missing.filter((entry) => entry.item.population === "adult").length;
  const paediatricMissing = missing.length - adultMissing;
  const pendingMissing = missing.filter((entry) => entry.text.includes("Pending pharmacist")).length;
  const report = `# Formulary reconciliation (dry run)

Generated ${new Date().toISOString().slice(0, 10)}.

Source: ${loaded.source}.

Catalogue: seed ${seedCatalogue().length} presentations. ${live.note}

No catalogue, stock, dispense, or prescription row was inserted, updated, or deleted. Running this script again only rewrites this report.

## Summary

- Workbook generics: ${loaded.rows.length} (${loaded.rows.filter((row) => row.population === "adult").length} adult, ${loaded.rows.filter((row) => row.population === "paediatric").length} paediatric).
- Presentations parsed: ${presentations.length}.
- Already present: ${present.length} (${adultPresent} adult, ${paediatricPresent} paediatric).
- Genuinely missing: ${missing.length} (${adultMissing} adult, ${paediatricMissing} paediatric). ${pendingMissing} of these would stay inactive until a pharmacist approves them.
- Duplicates and code collisions: ${duplicates.length}.
- Pharmacist review: ${review.length}. These are not activated.

Existing rows have no adult or paediatric flag. A matching strength and form is reported as already present and is not copied into a second row.

## Already present

${grouped(present) || "None."}

## Genuinely missing

${grouped(missing) || "None."}

## Duplicates

${duplicates.join("\n") || "None."}

## Needs pharmacist review

${grouped(review) || "None."}

## Suggested aliases

These names were listed as search synonyms on a generic that already exists. They were not written onto the catalogue.

${[...aliasLines, ...legacyAliasLines(workbookPath).filter((line) => !aliasLines.some((existing) => existing.startsWith(line.slice(0, 24))))].join("\n") || "None."}
`;
  if (process.argv.includes("--import")) {
    if (!live.note.startsWith("Live catalogue read")) throw new Error("The live catalogue was not read, so nothing was imported.");
    const result = await importMissing(inserts, catalogue);
    const imported = `# Formulary import

Imported ${new Date().toISOString().slice(0, 10)}.

${result.note}

- Inserted: ${result.inserted}.
- Left pending pharmacist approval: ${result.pending}. Those rows are stored and are hidden from the consultant prescribing list.
- Skipped because the medicine was already stored: ${result.skipped}.
- Existing catalogue codes were not updated. Stock, dispenses, and prescription text were not changed.

Running the import again inserts nothing when these presentations are already stored.
`;
    const importPath = resolve(process.cwd(), "docs", "formulary-import.md");
    writeFileSync(importPath, imported);
    console.log(`Wrote ${importPath}`);
    console.log(`Inserted ${result.inserted}; pending ${result.pending}; skipped ${result.skipped}.`);
    return;
  }

  const output = resolve(process.cwd(), "docs", "formulary-reconciliation.md");
  writeFileSync(output, report);
  console.log(`Wrote ${output}`);
  console.log(`Present ${present.length}; missing ${missing.length}; duplicates ${duplicates.length}; review ${review.length}.`);
}

async function importMissing(rows: InsertRow[], catalogue: Existing[]) {
  loadDatabaseUrl();
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("No database URL was set.");
  const withTimeout = /connect_timeout=/.test(url) ? url : `${url}${url.includes("?") ? "&" : "?"}connect_timeout=15`;
  const prisma = new PrismaClient({ datasources: { db: { url: withTimeout } } });
  try {
    if (rows.length === 0) return { inserted: 0, skipped: 0, pending: 0, note: "The live catalogue was updated by insert only." };
    const planned = rows.filter((row) => !findExisting(asPresentation(row), catalogue));
    if (planned.length === 0) return { inserted: 0, skipped: rows.length, pending: 0, note: "The live catalogue was updated by insert only." };
    const taken = new Set((await prisma.catalogMedication.findMany({
      where: { code: { in: planned.map((row) => row.code) } },
      select: { code: true },
    })).map((row) => row.code));
    const fresh = planned.filter((row) => !taken.has(row.code));
    let inserted = 0;
    for (let index = 0; index < fresh.length; index += 100) {
      const chunk = fresh.slice(index, index + 100);
      const result = await prisma.catalogMedication.createMany({
        data: chunk.map((row) => ({
          code: row.code,
          name: row.name,
          category: row.category,
          form: row.form,
          strength: row.strength,
          route: row.route,
          aware: row.aware,
          safetyNote: row.safetyNote,
          ingredients: row.ingredients,
        })),
        skipDuplicates: true,
      });
      inserted += result.count;
    }
    const pending = inserted === 0 ? 0 : (await prisma.catalogMedication.count({
      where: { code: { in: fresh.map((row) => row.code) }, safetyNote: { contains: "[formulary-pending]" } },
    }));
    if (inserted > 0) {
      const admin = await prisma.user.findFirst({ where: { role: "administrator", deletedAt: null }, select: { id: true } });
      if (admin) await writeAudit(prisma, admin.id, "catalog.medication", `Imported ${inserted} formulary presentations. ${pending} stay pending pharmacist approval. Existing medicines were not changed.`);
    }
    return { inserted, skipped: rows.length - inserted, pending, note: "The live catalogue was updated by insert only." };
  } finally {
    await prisma.$disconnect().catch(() => undefined);
  }
}

function asPresentation(row: InsertRow): Presentation {
  return {
    population: row.population === "paediatric" ? "paediatric" : "adult",
    catalogueId: row.code,
    name: row.name,
    form: row.form,
    strength: row.strength,
    route: row.route,
    uncertain: false,
    ambiguousRoute: false,
    status: "",
    safetyFlags: "",
    category: row.category,
    aware: row.aware,
    synonyms: "",
    notes: "",
  };
}

if (require.main === module) {
  main().catch((error: unknown) => {
    console.error(safeError(error));
    process.exitCode = 1;
  });
}
