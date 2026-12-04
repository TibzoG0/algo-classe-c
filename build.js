#!/usr/bin/env node
// Génère le site (site/manifest.js) et les tableaux du README à partir de :
//   algos/AAAA-MM-JJ_theme/            les codes vus en cours, un dossier par jour
//   exercices/feuille-NN_theme/NUM_nom/ les exercices du cahier, un dossier par exercice
// Chaque dossier contient des .c / .h et un descriptions.json optionnel (titre, résumé, conseil).
// Les fichiers .c / .h ne sont JAMAIS modifiés : ils sont seulement lus.

const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const SITE_DIR = path.join(ROOT, "site");
const README = path.join(ROOT, "README.md");

const MOIS = ["janvier","février","mars","avril","mai","juin","juillet",
  "août","septembre","octobre","novembre","décembre"];
const ACRONYMES = { tva: "TVA", c: "C", imc: "IMC", n: "N" };
// Les noms de dossiers n'ont pas d'accents : on les remet à l'affichage.
const ACCENTS = { entrees: "entrées", imbriquees: "imbriquées", iteratives: "itératives", repetitives: "répétitives",
  procedures: "procédures", recursivite: "récursivité", chaines: "chaînes", caracteres: "caractères", chainees: "chaînées" };

function prettify(slug) {
  return slug.split("-").map((w, i) => {
    if (ACRONYMES[w]) return ACRONYMES[w];
    w = ACCENTS[w] || w;
    return i === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w;
  }).join(" ");
}

const titleFromFile = name => prettify(name.replace(/\.[ch]$/, "").replace(/^\d+-/, ""));

function dateLabel(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MOIS[m - 1]} ${y}`;
}

const subdirs = dir => fs.existsSync(dir)
  ? fs.readdirSync(dir, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name)
  : [];

// Lit les .c / .h d'un dossier avec leurs résumés.
function readFiles(full) {
  let meta = {};
  const metaPath = path.join(full, "descriptions.json");
  if (fs.existsSync(metaPath)) {
    try { meta = JSON.parse(fs.readFileSync(metaPath, "utf8")); }
    catch (e) { console.warn(`  ! descriptions.json invalide dans ${full}: ${e.message}`); }
  }
  return fs.readdirSync(full)
    .filter(f => f.endsWith(".c") || f.endsWith(".h"))
    .sort((a, b) => (a.endsWith(".h") - b.endsWith(".h")) || a.localeCompare(b))
    .map(f => {
      // UTF-8 (fichiers créés sur GitHub) sinon latin1 (Visual Studio / Windows) : les accents restent lisibles.
      const buf = fs.readFileSync(path.join(full, f));
      let code = buf.toString("utf8");
      if (code.includes("�")) code = buf.toString("latin1");
      const m = meta[f] || {};
      return {
        file: f,
        ext: f.endsWith(".h") ? "h" : "c",
        title: m.title || titleFromFile(f),
        desc: m.desc || "",
        tip: m.tip || "",
        code,
        lines: code.split("\n").length,
      };
    });
}

// --- Cours : algos/AAAA-MM-JJ_theme ---
const cours = subdirs(path.join(ROOT, "algos"))
  .filter(d => /^\d{4}-\d{2}-\d{2}_/.test(d))
  .sort().reverse() // plus récent en premier
  .map(dir => {
    const [date, ...rest] = dir.split("_");
    return {
      section: "cours", group: "", path: `algos/${dir}`,
      title: prettify(rest.join("_")), badge: dateLabel(date),
      short: dateLabel(date).replace(/ \d{4}$/, ""),
      files: readFiles(path.join(ROOT, "algos", dir)),
    };
  });

// --- Exercices : exercices/feuille-NN_theme/NUM_nom ---
const num = s => parseInt(s, 10) || 0;
const feuilles = subdirs(path.join(ROOT, "exercices"))
  .filter(d => /^feuille-\d+_/.test(d))
  .sort((a, b) => num(a.slice(8)) - num(b.slice(8)));
const exercices = [];
for (const feuille of feuilles) {
  const group = `Feuille ${num(feuille.slice(8))} · ${prettify(feuille.split("_").slice(1).join("_"))}`;
  const exos = subdirs(path.join(ROOT, "exercices", feuille))
    .filter(d => /^\d+_/.test(d))
    .sort((a, b) => num(a) - num(b) || a.localeCompare(b));
  for (const exo of exos) {
    const [n, ...rest] = exo.split("_");
    exercices.push({
      section: "exercices", group, path: `exercices/${feuille}/${exo}`,
      title: `${n} ${rest.join("_")}`, badge: `Exercice ${n}`, short: `exo ${n}`,
      files: readFiles(path.join(ROOT, "exercices", feuille, exo)),
    });
  }
}

const projects = [...cours, ...exercices].filter(p => p.files.length);
const totalFiles = projects.reduce((s, p) => s + p.files.length, 0);

// --- Manifeste du site (JS global -> fonctionne aussi en double-clic, sans serveur) ---
fs.mkdirSync(SITE_DIR, { recursive: true });
fs.writeFileSync(
  path.join(SITE_DIR, "manifest.js"),
  "window.ALGO_DATA = " + JSON.stringify({ generatedAt: new Date().toISOString(), totalFiles, projects }, null, 2) + ";\n",
  "utf8"
);

// --- Tableaux du README, entre les marqueurs ---
const list = p => p.files.map(f => `\`${f.file}\``).join(", ");
const tables = {
  ALGOS: "| Jour | Thème | Fichiers |\n|------|-------|----------|\n" +
    cours.map(p => `| **${p.badge}** | ${p.title} | ${list(p)} |`).join("\n"),
  EXOS: "| Exercice | Feuille | Fichiers |\n|----------|---------|----------|\n" +
    exercices.map(p => `| **${p.title}** | ${p.group} | ${list(p)} |`).join("\n"),
};
if (fs.existsSync(README)) {
  let txt = fs.readFileSync(README, "utf8");
  for (const [k, table] of Object.entries(tables)) {
    txt = txt.replace(new RegExp(`<!-- ${k}:START -->[\\s\\S]*<!-- ${k}:END -->`), `<!-- ${k}:START -->\n${table}\n<!-- ${k}:END -->`);
  }
  fs.writeFileSync(README, txt, "utf8");
}

console.log(`OK : ${totalFiles} fichiers, ${cours.length} cours, ${exercices.length} exercices -> site/manifest.js + README.md`);
