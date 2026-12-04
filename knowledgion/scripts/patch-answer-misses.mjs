/**
 * Add reported misses + more modern club players that keep getting left out.
 */
import { readFileSync, writeFileSync } from "node:fs";

const keyOf = (label) =>
  label
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

function build(label, aliases = [], weight = 18) {
  const set = new Set(
    [label, ...aliases].filter(Boolean).map((s) => String(s).toLowerCase()),
  );
  for (const raw of [...set]) {
    if (raw.includes("-")) {
      set.add(raw.replace(/-/g, " "));
      set.add(raw.replace(/-/g, ""));
    }
    // Drop first name variants for double-barrel surnames
    const parts = raw.split(/\s+/);
    if (parts.length >= 2) {
      const last = parts[parts.length - 1];
      if (last.length > 2) set.add(last);
      if (parts.length >= 3) {
        set.add(parts.slice(-2).join(" "));
      }
    }
  }
  return { label, aliases: [...set], weight };
}

function merge(existing, additions) {
  const byKey = new Map();
  for (const ans of existing) {
    byKey.set(keyOf(ans.label), {
      label: ans.label,
      aliases: [...new Set([...(ans.aliases || []), ans.label.toLowerCase()])],
      weight: ans.weight,
    });
  }
  for (const [label, aliases, weight] of additions) {
    const built = build(label, aliases, weight ?? 18);
    const k = keyOf(built.label);
    if (byKey.has(k)) {
      const cur = byKey.get(k);
      cur.aliases = [...new Set([...cur.aliases, ...built.aliases])];
      cur.weight = Math.min(cur.weight, built.weight);
      if (built.label.length >= cur.label.length) cur.label = built.label;
    } else {
      byKey.set(k, built);
    }
  }
  return [...byKey.values()];
}

const PACKS = {
  "deep-psg": [
    ["Hatem Ben Arfa", ["ben arfa", "hatem ben arfa", "benarfa"], 14],
    ["Lucas Hernandez", ["lucas hernandez"], 20],
    ["Presnel Kimpembe", ["kimpembe"], 18],
    ["Nordi Mukiele", ["mukiele"], 26],
    ["Renato Sanches", ["sanches"], 24],
    ["Ander Herrera", ["herrera"], 22],
    ["Thiago Motta", ["motta"], 28],
    ["Adrien Rabiot", ["rabiot"], 20],
    ["Javier Pastore", ["pastore"], 22],
    ["Zlatan Ibrahimovic", ["zlatan", "ibra", "ibrahimovic"], 10],
    ["Serge Aurier", ["aurier"], 25],
    ["Maxwell", ["maxwell"], 30],
    ["Thiago Silva", ["thiago silva"], 12],
    ["Marquinhos", ["marquinhos"], 12],
    ["Achraf Hakimi", ["hakimi"], 13],
    ["Ousmane Dembele", ["dembele", "dembélé"], 12],
    ["Vitinha", ["vitinha"], 16],
    ["Bradley Barcola", ["barcola"], 17],
    ["Desire Doue", ["doue", "désiré doué", "desire doue"], 19],
    ["Joao Neves", ["joao neves", "neves"], 18],
    ["Nuno Mendes", ["nuno mendes"], 16],
    ["Khvicha Kvaratskhelia", ["kvaratskhelia", "kvara"], 15],
    ["Lee Kang-in", ["kang in", "lee kang in"], 21],
    ["Fabian Ruiz", ["fabian ruiz"], 20],
    ["Goncalo Ramos", ["ramos", "goncalo ramos"], 19],
    ["Kang-in Lee", ["kang-in"], 99],
  ],
  "deep-spurs": [
    [
      "Luca Williams-Barnett",
      [
        "williams-barnett",
        "williams barnett",
        "william barnett",
        "williamsbarnett",
        "barnett",
        "luca williams-barnett",
        "luca williams barnett",
        "luca barnett",
        "lwb",
      ],
      12,
    ],
    [
      "Antin Kinsky",
      ["kinsky", "kinský", "antonin kinsky", "antonín kinský", "antonin kinský"],
      14,
    ],
    ["Rodrigo Bentancur", ["bentancur", "betancur"], 13],
    ["Radu Dragusin", ["dragusin", "drăgușin", "dragushin"], 18],
    ["Mathys Tel", ["tel"], 16],
    ["Djed Spence", ["spence"], 19],
    ["Destiny Udogie", ["udogie"], 15],
    ["Micky van de Ven", ["van de ven"], 13],
    ["Cristian Romero", ["romero", "cuti"], 12],
    ["Pedro Porro", ["porro"], 14],
    ["Dejan Kulusevski", ["kulusevski"], 13],
    ["Brennan Johnson", ["johnson", "brennan johnson"], 14],
    ["Dominic Solanke", ["solanke"], 15],
    ["James Maddison", ["maddison"], 11],
    ["Son Heung-min", ["son", "heung-min son", "son heung min"], 9],
    ["Guglielmo Vicario", ["vicario"], 15],
    ["Yves Bissouma", ["bissouma"], 16],
    ["Pape Matar Sarr", ["sarr", "pape sarr"], 17],
    ["Archie Gray", ["archie gray", "gray"], 20],
    ["Lucas Bergvall", ["bergvall"], 19],
    ["Mikey Moore", ["mikey moore", "moore"], 21],
    ["Wilson Odobert", ["odobert"], 18],
    ["Xavi Simons", ["simons", "xavi simons"], 17],
    ["Kevin Danso", ["danso"], 20],
    ["Joao Palhinha", ["palhinha"], 18],
    ["Richarlison", ["richarlison"], 14],
    ["Heung-Min Son", ["son"], 99],
  ],
};

const srcPath = "src/data/deepPullQuestions.ts";
const bank = JSON.parse(
  readFileSync(srcPath, "utf8").match(
    /export const DEEP_PULL_QUESTIONS: Question\[\] = ([\s\S]*);/,
  )[1],
);

for (const q of bank) {
  const pack = PACKS[q.id];
  if (!pack) continue;
  const before = q.answers.length;
  q.answers = merge(
    q.answers,
    pack.filter(([, , w]) => (w ?? 18) < 99),
  );
  console.log(q.id, before, "->", q.answers.length);
}

writeFileSync(
  srcPath,
  `import type { Question } from "./types";\n\n/** Deep-pull prompts: easy to answer, scored by how rare the pick is. */\nexport const DEEP_PULL_QUESTIONS: Question[] = ${JSON.stringify(bank, null, 2)};\n`,
);
console.log("done");
