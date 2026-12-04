(function () {
  const data = window.ALGO_DATA;
  const editor = document.getElementById("editor");
  const tree = document.getElementById("tree");

  if (!data || !data.days || !data.days.length) {
    editor.innerHTML = '<p class="empty">Aucun fichier. Lance <code>node build.js</code>.</p>';
    return;
  }

  const PALETTE = ["#22d3ee", "#a78bfa", "#34d399", "#fbbf24", "#fb7185", "#60a5fa", "#f97316", "#2dd4bf"];
  const color = i => PALETTE[i % PALETTE.length];

  let active = { d: 0, f: 0 };
  const collapsed = new Set();

  const esc = s => s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const matches = (a, q) => !q || (a.title + " " + a.desc + " " + a.tip + " " + a.file + " " + a.code).toLowerCase().includes(q);

  // Lien Compiler Explorer (godbolt) pré-rempli avec le code.
  function godboltUrl(code) {
    const state = { sessions: [{ id: 1, language: "c", source: code, compilers: [{ id: "cg142", options: "" }] }] };
    const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(state))));
    return "https://godbolt.org/clientstate/" + encodeURIComponent(b64);
  }

  // ---- Sidebar ----
  function renderTree(q) {
    q = (q || "").trim().toLowerCase();
    tree.innerHTML = "";
    let visible = 0;

    data.days.forEach((day, di) => {
      const files = day.algos.map((a, fi) => ({ a, fi })).filter(x => matches(x.a, q));
      if (!files.length) return;
      visible += files.length;

      const folder = document.createElement("div");
      folder.className = "folder" + (collapsed.has(di) && !q ? " collapsed" : "");
      folder.style.setProperty("--day-color", color(di));

      const head = document.createElement("div");
      head.className = "folder-head";
      head.innerHTML =
        `<span class="chev">▼</span><span class="folder-dot"></span>` +
        `<span class="folder-label">${esc(day.theme)}</span><span class="folder-date">${day.dateLabel.replace(/ \d{4}$/, "")}</span>`;
      head.onclick = () => { if (collapsed.has(di)) collapsed.delete(di); else collapsed.add(di); renderTree(document.getElementById("search").value); };
      folder.appendChild(head);

      const list = document.createElement("div");
      list.className = "folder-files";
      files.forEach(({ a, fi }) => {
        const item = document.createElement("div");
        const isActive = active.d === di && active.f === fi;
        item.className = "file-item" + (isActive ? " active" : "");
        item.innerHTML = `<span class="file-ic${a.ext === "h" ? " h-file" : ""}">${a.ext === "h" ? "◇" : "▸"}</span><span class="file-name mono">${esc(a.file)}</span>`;
        item.onclick = () => selectFile(di, fi);
        list.appendChild(item);
      });
      folder.appendChild(list);
      tree.appendChild(folder);
    });

    if (!visible) tree.innerHTML = '<p style="padding:20px 16px;color:var(--faint);font-size:.85rem">Aucun résultat.</p>';
    document.getElementById("fileCount").textContent = data.totalAlgos;
  }

  // ---- Éditeur ----
  function selectFile(d, f) {
    active = { d, f };
    renderEditor();
    document.querySelectorAll(".file-item").forEach(el => el.classList.remove("active"));
    renderTree(document.getElementById("search").value); // refresh active state
    document.body.classList.remove("nav-open");
    editor.scrollTop = 0;
  }

  function renderEditor() {
    const day = data.days[active.d];
    const a = day.algos[active.f];
    const col = color(active.d);
    editor.style.setProperty("--day-color", col);

    const gutter = Array.from({ length: a.lines }, (_, i) => `<span>${i + 1}</span>`).join("");
    const runBtn = a.ext === "c"
      ? `<a class="btn primary" href="${godboltUrl(a.code)}" target="_blank" rel="noopener">▶ Ouvrir dans un compilateur</a>`
      : "";

    editor.innerHTML = `
      <div class="breadcrumb">
        <span class="bc-dot"></span>${esc(day.theme)}
        <span class="sep">›</span><span class="mono">${esc(a.file)}</span>
      </div>
      <div class="file-title">
        <h1>${esc(a.title)}</h1>
        <div class="badges">
          <span class="badge day">${esc(day.dateLabel)}</span>
          <span class="badge ${a.ext === "h" ? "type-h" : ""}">${a.ext === "h" ? "En-tête .h" : "Langage C"}</span>
          <span class="badge">${a.lines} lignes</span>
        </div>
      </div>
      ${a.desc ? `<p class="desc">${esc(a.desc)}</p>` : ""}
      ${a.tip ? `<div class="tip"><strong>💡 Conseil :</strong> ${esc(a.tip)}</div>` : ""}
      <div class="toolbar">
        <button class="btn" id="copyBtn">⧉ Copier le code</button>
        ${runBtn}
      </div>
      <div class="code-shell">
        <div class="window-bar">
          <span class="wbtn r"></span><span class="wbtn y"></span><span class="wbtn g"></span>
          <span class="window-title mono">${esc(a.file)}</span>
        </div>
        <div class="code-scroll">
          <div class="gutter mono">${gutter}</div>
          <pre class="code"><code class="language-c"></code></pre>
        </div>
      </div>`;

    const codeEl = editor.querySelector("code");
    codeEl.textContent = a.code;
    if (window.hljs) window.hljs.highlightElement(codeEl);

    editor.querySelector("#copyBtn").onclick = e => {
      navigator.clipboard.writeText(a.code).then(() => {
        const b = e.currentTarget;
        b.textContent = "✓ Copié"; b.classList.add("done");
        setTimeout(() => { b.textContent = "⧉ Copier le code"; b.classList.remove("done"); }, 1500);
      });
    };
  }

  // ---- Thème ----
  const themeBtn = document.getElementById("themeToggle");
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    document.getElementById("hljs-dark").disabled = (t === "light");
    document.getElementById("hljs-light").disabled = (t !== "light");
    themeBtn.textContent = t === "light" ? "☀️" : "🌙";
    try { localStorage.setItem("algos-theme", t); } catch (e) {}
  }
  themeBtn.onclick = () => applyTheme(document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light");
  let saved = "dark";
  try { saved = localStorage.getItem("algos-theme") || "dark"; } catch (e) {}
  applyTheme(saved);

  // ---- Recherche & nav mobile ----
  document.getElementById("search").addEventListener("input", e => renderTree(e.target.value));
  document.getElementById("menuToggle").onclick = () => document.body.classList.toggle("nav-open");
  document.getElementById("backdrop").onclick = () => document.body.classList.remove("nav-open");

  // ---- Pied de sidebar ----
  document.getElementById("sidebarFoot").innerHTML =
    `${data.totalAlgos} fichiers · ${data.totalDays} jours<br>Mis à jour le ${new Date(data.generatedAt).toLocaleDateString("fr-FR")}`;

  // ---- Init ----
  renderTree("");
  renderEditor();
})();
