#!/usr/bin/env node
// Génère le site et la table du README à partir des dossiers algos/.
// Pour ajouter un cours : dépose un dossier algos/AAAA-MM-JJ_theme/ avec des .c
// (et un descriptions.json optionnel), puis relance ce script (ou push : l'Action le fait).
// Les fichiers .c ne sont JAMAIS modifiés : ils sont seulement lus (en UTF-8 ou latin1, détecté automatiquement).

const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const ALGOS_DIR = path.join(ROOT, "algos");
const SITE_DIR = path.join(ROOT, "site");
const README = path.join(ROOT, "README.md");

const MOIS = ["janvier","février","mars","avril","mai","juin","juillet",
  "août","septembre","octobre","novembre","décembre"];
const ACRONYMES = { tva: "TVA", c: "C", imc: "IMC", n: "N" };

function prettify(slug) {
  return slug.split("-").map((w, i) => {
    if (ACRONYMES[w]) return ACRONYMES[w];
    return i === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w;
  }).join(" ");
}

function titleFromFile(name) {
  return prettify(name.replace(/\.[ch]$/, "").replace(/^\d+-/, ""));
}

function dateLabel(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MOIS[m - 1]} ${y}`;
}

// --- Lecture des dossiers ---
const dayDirs = fs.readdirSync(ALGOS_DIR, { withFileTypes: true })
  .filter(e => e.isDirectory() && /^\d{4}-\d{2}-\d{2}_/.test(e.name))
  .map(e => e.name)
  .sort().reverse(); // plus récent en premier

let totalAlgos = 0;
const days = dayDirs.map(dir => {
  const [date, ...rest] = dir.split("_");
  const theme = prettify(rest.join("_"));
  const full = path.join(ALGOS_DIR, dir);

  let meta = {};
  const metaPath = path.join(full, "descriptions.json");
  if (fs.existsSync(metaPath)) {
    try { meta = JSON.parse(fs.readFileSync(metaPath, "utf8")); }
    catch (e) { console.warn(`  ! descriptions.json invalide dans ${dir}: ${e.message}`); }
  }

  const algos = fs.readdirSync(full)
    .filter(f => f.endsWith(".c") || f.endsWith(".h"))
    .sort()
    .map(f => {
      // UTF-8 (fichiers créés sur GitHub) sinon latin1 (Visual Studio / Windows) : les accents restent lisibles.
      const buf = fs.readFileSync(path.join(full, f));
      let code = buf.toString("utf8");
      if (code.includes("\uFFFD")) code = buf.toString("latin1");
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

  totalAlgos += algos.length;
  return { date, dateLabel: dateLabel(date), theme, slug: dir, algos };
});

// --- Écriture du manifeste du site (JS global -> fonctionne aussi en double-clic, sans serveur) ---
const manifest = { generatedAt: new Date().toISOString(), totalAlgos, totalDays: days.length, days };
fs.mkdirSync(SITE_DIR, { recursive: true });
fs.writeFileSync(
  path.join(SITE_DIR, "manifest.js"),
  "window.ALGO_DATA = " + JSON.stringify(manifest, null, 2) + ";\n",
  "utf8"
);

// --- Mise à jour de la table du README entre les marqueurs ---
const rows = days.map(d => {
  const noms = d.algos.map(a => `\`${a.title}\``).join(", ");
  return `| **${d.dateLabel}** | ${d.theme} | ${d.algos.length} | ${noms} |`;
}).join("\n");
const table = `| Jour | Thème | Nb | Algorithmes |\n|------|-------|----|-------------|\n${rows}`;

if (fs.existsSync(README)) {
  const txt = fs.readFileSync(README, "utf8");
  const updated = txt.replace(
    /<!-- ALGOS:START -->[\s\S]*<!-- ALGOS:END -->/,
    `<!-- ALGOS:START -->\n${table}\n<!-- ALGOS:END -->`
  );
  fs.writeFileSync(README, updated, "utf8");
}

console.log(`OK : ${totalAlgos} algos sur ${days.length} jours -> site/manifest.js + README.md`);
