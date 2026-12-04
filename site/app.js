(function () {
  const data = window.ALGO_DATA;
  const editor = document.getElementById("editor");
  const tree = document.getElementById("tree");
  const search = document.getElementById("search");

  if (!data || !data.projects || !data.projects.length) {
    editor.innerHTML = '<p class="empty">Aucun fichier. Lance <code>node build.js</code>.</p>';
    return;
  }

  const P = data.projects;
  const SECTIONS = [["cours", "Codes vus en cours"], ["exercices", "Exercices du cahier"]];
  const PALETTE = ["#22d3ee", "#a78bfa", "#34d399", "#fbbf24", "#fb7185", "#60a5fa", "#f97316", "#2dd4bf"];
  const groupsOf = s => [...new Set(P.filter(p => p.section === s).map(p => p.group))];
  // une couleur par jour de cours, une par feuille d'exercices
  const color = pi => {
    const p = P[pi];
    return PALETTE[(p.section === "cours" ? pi : groupsOf("exercices").indexOf(p.group) + 3) % PALETTE.length];
  };

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const key = (pi, fi) => pi + "/" + fi;

  let active = { p: 0, f: P[0].files.findIndex(f => f.ext === "c") };
  if (active.f < 0) active.f = 0;
  let editing = false;
  const edits = {};                                       // code modifié dans la page, par fichier
  const closed = new Set();                               // noeuds repliés
  const openProjects = new Set([0]);                      // projets dépliés
  const codeOf = (pi, fi) => edits[key(pi, fi)] ?? P[pi].files[fi].code;

  // ---------- Explorateur de solutions ----------
  function matches(f, p, q) {
    return !q || (f.title + " " + f.desc + " " + f.tip + " " + f.file + " " + p.title + " " + p.badge + " " + f.code).toLowerCase().includes(q);
  }

  function fileRow(pi, fi, depth) {
    const f = P[pi].files[fi];
    const on = active.p === pi && active.f === fi;
    return `<div class="node file${on ? " active" : ""}" role="treeitem" tabindex="0" data-file="${pi}:${fi}" style="--d:${depth};--c:${color(pi)}">
      <span class="ic ext-${f.ext}">${f.ext === "h" ? "h" : "C"}</span><span class="lbl mono">${esc(f.file)}${edits[key(pi, fi)] !== undefined ? "*" : ""}</span></div>`;
  }

  function folderRow(id, label, depth, extra = "", cls = "") {
    const isClosed = closed.has(id);
    return `<div class="node folder ${cls}${isClosed ? " closed" : ""}" role="treeitem" aria-expanded="${!isClosed}" tabindex="0" data-toggle="${esc(id)}" style="--d:${depth}">
      <span class="chev">▾</span>${label}${extra}</div>`;
  }

  function renderTree() {
    const q = search.value.trim().toLowerCase();
    let html = `<div class="node solution" style="--d:0"><span class="ic sol">◆</span><span class="lbl">Solution « algos-classe » (${P.length} projets)</span></div>`;
    let visible = 0;

    for (const [sid, slabel] of SECTIONS) {
      let sectionHtml = "";
      for (const g of groupsOf(sid)) {
        let groupHtml = "";
        P.forEach((p, pi) => {
          if (p.section !== sid || p.group !== g) return;
          const files = p.files.map((f, fi) => fi).filter(fi => matches(p.files[fi], p, q));
          if (!files.length) return;
          visible += files.length;
          const depth = g ? 3 : 2;
          const open = q || openProjects.has(pi);
          groupHtml += `<div class="node project${open ? "" : " closed"}${active.p === pi ? " current" : ""}" role="treeitem" aria-expanded="${!!open}" tabindex="0" data-project="${pi}" style="--d:${depth};--c:${color(pi)}">
            <span class="chev">▾</span><span class="ic proj"></span><span class="lbl">${esc(p.title)}</span><span class="meta">${esc(p.short)}</span></div>`;
          if (!open) return;
          const heads = files.filter(fi => p.files[fi].ext === "h"), srcs = files.filter(fi => p.files[fi].ext === "c");
          for (const [kind, label, list] of [["h", "Fichiers d'en-tête", heads], ["c", "Fichiers sources", srcs]]) {
            if (!list.length) continue;
            const id = `f:${pi}:${kind}`;
            groupHtml += folderRow(id, `<span class="ic filt"></span><span class="lbl">${label}</span>`, depth + 1, "", "filter");
            if (!closed.has(id) || q) groupHtml += list.map(fi => fileRow(pi, fi, depth + 2)).join("");
          }
        });
        if (!groupHtml) continue;
        if (g) {
          const id = "g:" + g;
          sectionHtml += folderRow(id, `<span class="ic grp"></span><span class="lbl">${esc(g)}</span>`, 2);
          if (!closed.has(id) || q) sectionHtml += groupHtml;
        } else sectionHtml += groupHtml;
      }
      if (!sectionHtml) continue;
      const id = "s:" + sid;
      html += folderRow(id, `<span class="ic sec"></span><span class="lbl">${slabel}</span>`, 1, "", "section");
      if (!closed.has(id) || q) html += sectionHtml;
    }

    tree.innerHTML = visible ? html : '<p class="no-result">Aucun résultat.</p>';
  }

  tree.addEventListener("click", e => {
    const n = e.target.closest(".node");
    if (!n) return;
    if (n.dataset.file) {
      const [pi, fi] = n.dataset.file.split(":").map(Number);
      return selectFile(pi, fi);
    }
    if (n.dataset.project) {
      const pi = Number(n.dataset.project);
      openProjects.has(pi) ? openProjects.delete(pi) : openProjects.add(pi);
    }
    if (n.dataset.toggle) {
      const id = n.dataset.toggle;
      closed.has(id) ? closed.delete(id) : closed.add(id);
    }
    renderTree();
  });
  tree.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.target.click(); }
  });

  // ---------- Fichier ouvert ----------
  function selectFile(pi, fi) {
    active = { p: pi, f: fi };
    openProjects.add(pi);
    editing = false;
    renderTree();
    renderEditor();
    document.body.classList.remove("nav-open");
    editor.scrollTop = 0;
  }

  // Compiler Explorer (godbolt) pré-rempli avec le code.
  function godboltUrl(code) {
    const state = { sessions: [{ id: 1, language: "c", source: code, compilers: [{ id: "cg142", options: "-lm" }] }] };
    return "https://godbolt.org/clientstate/" + encodeURIComponent(btoa(unescape(encodeURIComponent(JSON.stringify(state)))));
  }

  const hasMain = code => /\bint\s+main\s*\(|\bvoid\s+main\s*\(/.test(code);
  const windowsOnly = code => /#\s*include\s*[<"](windows|conio)\.h[>"]/i.test(code);

  function renderEditor() {
    const p = P[active.p], a = p.files[active.f];
    const code = codeOf(active.p, active.f);
    const modified = edits[key(active.p, active.f)] !== undefined;
    editor.style.setProperty("--c", color(active.p));

    editor.innerHTML = `
      <div class="tabs">
        <div class="tab active mono"><span class="ic ext-${a.ext}">${a.ext === "h" ? "h" : "C"}</span>${esc(a.file)}${modified ? "*" : ""}</div>
        <div class="tab-path mono">${esc(p.path)}</div>
      </div>
      <div class="doc">
        <div class="file-title">
          <h1>${esc(a.title)}</h1>
          <div class="badges">
            <span class="badge day">${esc(p.badge)}</span>
            <span class="badge">${a.ext === "h" ? "En-tête .h" : "Langage C"}</span>
            <span class="badge">${code.split("\n").length} lignes</span>
          </div>
        </div>
        ${a.desc ? `<p class="desc">${esc(a.desc)}</p>` : ""}
        ${a.tip ? `<div class="tip"><strong>Conseil :</strong> ${esc(a.tip)}</div>` : ""}

        <div class="toolbar" role="toolbar">
          <button class="btn run" id="runBtn" title="Compiler et exécuter (Ctrl+Entrée)"><span class="play">▶</span> Exécuter</button>
          <button class="btn" id="editBtn" aria-pressed="${editing}">${editing ? "✓ Terminer" : "✎ Modifier"}</button>
          ${modified ? '<button class="btn" id="resetBtn">↺ Code d\'origine</button>' : ""}
          <button class="btn" id="copyBtn">⧉ Copier</button>
          ${a.ext === "c" ? `<a class="btn ghost" href="${godboltUrl(code)}" target="_blank" rel="noopener">Ouvrir dans Compiler Explorer ↗</a>` : ""}
        </div>

        <div class="code-shell${editing ? " editing" : ""}">
          <div class="code-scroll">
            <div class="gutter mono" id="gutter"></div>
            ${editing
              ? `<textarea id="codeEdit" class="code-edit mono" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Code source">${esc(code)}</textarea>`
              : '<pre class="code"><code class="language-c"></code></pre>'}
          </div>
        </div>

        <section class="console" aria-label="Console">
          <div class="console-head"><span>Console</span><span class="console-status" id="status"></span></div>
          <div class="console-body">
            <label class="stdin">
              <span>Entrées clavier <em>(une valeur par ligne, dans l'ordre des scanf)</em></span>
              <textarea id="stdin" class="mono" rows="5" spellcheck="false" placeholder="ex :&#10;12&#10;8&#10;-1"></textarea>
            </label>
            <div class="stdout">
              <span>Sortie</span>
              <pre id="output" class="mono">Clique sur ▶ Exécuter pour lancer le programme.</pre>
            </div>
          </div>
        </section>
      </div>`;

    const gutter = editor.querySelector("#gutter");
    const setGutter = txt => { gutter.innerHTML = Array.from({ length: txt.split("\n").length }, (_, i) => `<span>${i + 1}</span>`).join(""); };
    setGutter(code);

    if (editing) {
      const ta = editor.querySelector("#codeEdit");
      const fit = () => { ta.style.height = "auto"; ta.style.height = ta.scrollHeight + "px"; };
      ta.addEventListener("input", () => {
        edits[key(active.p, active.f)] = ta.value;
        setGutter(ta.value);
        fit();
        const tab = editor.querySelector(".tab.active");
        tab.lastChild.textContent = a.file + "*";
      });
      ta.addEventListener("keydown", e => {
        if (e.key === "Tab") { e.preventDefault(); ta.setRangeText("\t", ta.selectionStart, ta.selectionEnd, "end"); ta.dispatchEvent(new Event("input")); }
      });
      fit();
      ta.focus();
    } else {
      const codeEl = editor.querySelector("code");
      codeEl.textContent = code;
      if (window.hljs) window.hljs.highlightElement(codeEl);
    }

    editor.querySelector("#editBtn").onclick = () => { editing = !editing; renderEditor(); renderTree(); };
    const reset = editor.querySelector("#resetBtn");
    if (reset) reset.onclick = () => { delete edits[key(active.p, active.f)]; editing = false; renderEditor(); renderTree(); };
    editor.querySelector("#copyBtn").onclick = e => {
      const b = e.currentTarget;
      navigator.clipboard.writeText(codeOf(active.p, active.f)).then(() => {
        b.textContent = "✓ Copié"; b.classList.add("done");
        setTimeout(() => { b.textContent = "⧉ Copier"; b.classList.remove("done"); }, 1500);
      });
    };
    editor.querySelector("#runBtn").onclick = run;
  }

  // ---------- Exécution (API Compiler Explorer, gcc 14.2) ----------
  async function run() {
    const p = P[active.p];
    const out = editor.querySelector("#output"), status = editor.querySelector("#status"), btn = editor.querySelector("#runBtn");
    const files = p.files.map((f, fi) => ({ name: f.file, ext: f.ext, code: codeOf(active.p, fi) }));
    const current = files[active.f];
    const setOut = (cls, text) => { out.className = "mono " + cls; out.textContent = text; };

    // Le programme à lancer : le fichier ouvert s'il a un main, sinon le main du projet.
    const mains = files.filter(f => f.ext === "c" && hasMain(f.code));
    const main = hasMain(current.code) ? current : mains.length === 1 ? mains[0] : null;
    if (!main) return setOut("err", mains.length ? "Ce dossier contient plusieurs programmes : ouvre celui qui contient main() puis clique sur Exécuter."
                                                 : "Aucune fonction main() : ce fichier ne peut pas être lancé seul.");
    if (windowsOnly(main.code)) return setOut("err", "Ce programme utilise windows.h (ou conio.h) : il ne fonctionne que sous Windows.\nLance-le dans Visual Studio.");

    // Les autres .c sans main sont compilés avec, sauf s'ils sont déjà inclus par un #include "x.c".
    const included = new Set(files.flatMap(f => [...f.code.matchAll(/#\s*include\s*"([^"]+\.c)"/g)].map(m => m[1])));
    const extraC = files.filter(f => f !== main && f.ext === "c" && !hasMain(f.code) && !included.has(f.name));
    const body = {
      source: main.code,
      lang: "c",
      files: files.filter(f => f !== main).map(f => ({ filename: f.name, contents: f.code })),
      options: {
        userArguments: [...extraC.map(f => f.name), "-lm"].join(" "),
        executeParameters: { args: [], stdin: editor.querySelector("#stdin").value + "\n" },
        compilerOptions: { executorRequest: true },
        filters: { execute: true },
        tools: [], libraries: [],
      },
      allowStoreCodeDebug: true,
    };

    btn.disabled = true;
    status.textContent = "compilation…";
    setOut("", "");
    try {
      const r = await fetch("https://godbolt.org/api/compiler/cg142/compile", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body),
      });
      if (!r.ok) throw new Error("HTTP " + r.status);
      const j = await r.json();
      const lines = arr => (arr || []).map(x => x.text).join("\n");
      const build = j.buildResult || {};
      if (build.code && build.code !== 0) {
        status.textContent = "erreur de compilation";
        return setOut("err", lines(build.stderr).replace(/<source>|\/app\/example\.c/g, main.name) || "Erreur de compilation.");
      }
      const stdout = lines(j.stdout), stderr = lines(j.stderr);
      status.textContent = j.timedOut ? "arrêté (trop long)" : `terminé · code ${j.code}` + (j.execTime ? ` · ${j.execTime} ms` : "");
      setOut(j.code === 0 && !j.timedOut ? "" : "warn",
        (stdout || "(aucune sortie)") + (stderr ? "\n" + stderr : "") +
        (j.timedOut ? "\n\nLe programme a été arrêté : boucle infinie, ou il attendait d'autres entrées (pense à ajouter le choix « Quitter » à la fin)." : ""));
    } catch (e) {
      status.textContent = "";
      setOut("err", "Impossible de joindre le compilateur en ligne (" + e.message + "). Réessaie dans un instant, ou utilise « Ouvrir dans Compiler Explorer ».");
    } finally {
      btn.disabled = false;
    }
  }

  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); run(); }
  });

  // ---------- Thème ----------
  const themeBtn = document.getElementById("themeToggle");
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    document.getElementById("hljs-dark").disabled = (t === "light");
    document.getElementById("hljs-light").disabled = (t !== "light");
    themeBtn.textContent = t === "light" ? "☀" : "☾";
    try { localStorage.setItem("algos-theme", t); } catch (e) {}
  }
  themeBtn.onclick = () => applyTheme(document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light");
  let saved = "dark";
  try { saved = localStorage.getItem("algos-theme") || "dark"; } catch (e) {}
  applyTheme(saved);

  // ---------- Recherche & navigation mobile ----------
  search.addEventListener("input", renderTree);
  document.getElementById("menuToggle").onclick = () => document.body.classList.toggle("nav-open");
  document.getElementById("backdrop").onclick = () => document.body.classList.remove("nav-open");

  const nCours = P.filter(p => p.section === "cours").length;
  document.getElementById("sidebarFoot").innerHTML =
    `${data.totalFiles} fichiers · ${nCours} cours · ${P.length - nCours} exercices<br>Mis à jour le ${new Date(data.generatedAt).toLocaleDateString("fr-FR")}`;

  renderTree();
  renderEditor();
})();
