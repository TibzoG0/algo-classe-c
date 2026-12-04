(function () {
  const data = window.ALGO_DATA;
  const content = document.getElementById("content");

  if (!data || !data.days || !data.days.length) {
    content.innerHTML = '<p class="empty">Aucun algo trouvé. Lance <code>node build.js</code> pour générer les données.</p>';
    return;
  }

  // Stats
  document.getElementById("stats").innerHTML =
    `<span class="stat">${data.totalAlgos} algorithmes</span>` +
    `<span class="stat">${data.totalDays} jours de cours</span>`;
  document.getElementById("gen").textContent =
    "mis à jour le " + new Date(data.generatedAt).toLocaleString("fr-FR");

  // Chips (Tous + un par jour)
  const chipsEl = document.getElementById("chips");
  let activeDay = "all";
  function renderChips() {
    const chips = [`<button class="chip ${activeDay === "all" ? "active" : ""}" data-day="all">Tous</button>`];
    data.days.forEach(d => {
      chips.push(`<button class="chip ${activeDay === d.slug ? "active" : ""}" data-day="${d.slug}">${d.dateLabel} · ${d.theme}</button>`);
    });
    chipsEl.innerHTML = chips.join("");
  }

  const esc = s => s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

  function render() {
    const q = document.getElementById("search").value.trim().toLowerCase();
    let shown = 0;
    const html = data.days
      .filter(d => activeDay === "all" || d.slug === activeDay)
      .map(d => {
        const algos = d.algos.filter(a =>
          !q || (a.title + " " + a.desc + " " + a.tip + " " + a.file + " " + a.code).toLowerCase().includes(q)
        );
        if (!algos.length) return "";
        shown += algos.length;
        const cards = algos.map(a => `
          <div class="card">
            <div class="card-head">
              <div class="card-title">
                <h3>${esc(a.title)}</h3>
                <span class="file">${esc(a.file)}</span>
              </div>
              <span class="badge">${a.lines} lignes</span>
              <span class="chevron">▶</span>
            </div>
            <div class="card-body">
              ${a.desc ? `<p class="desc">${esc(a.desc)}</p>` : ""}
              ${a.tip ? `<div class="tip"><strong>💡 Conseil :</strong> ${esc(a.tip)}</div>` : ""}
              <div class="code-wrap">
                <button class="copy-btn">Copier</button>
                <pre><code class="language-c">${esc(a.code)}</code></pre>
              </div>
            </div>
          </div>`).join("");
        return `<section class="day">
          <div class="day-head">
            <h2>${esc(d.theme)}</h2>
            <span class="date">${d.dateLabel}</span>
            <span class="count">${algos.length} algo${algos.length > 1 ? "s" : ""}</span>
          </div>${cards}
        </section>`;
      }).join("");

    content.innerHTML = shown ? html : '<p class="empty">Aucun résultat pour cette recherche 🤷</p>';
    content.querySelectorAll("pre code").forEach(el => window.hljs && window.hljs.highlightElement(el));
  }

  // Interactions
  chipsEl.addEventListener("click", e => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    activeDay = btn.dataset.day;
    renderChips();
    render();
  });

  content.addEventListener("click", e => {
    const copy = e.target.closest(".copy-btn");
    if (copy) {
      e.stopPropagation();
      const code = copy.parentElement.querySelector("code").textContent;
      navigator.clipboard.writeText(code).then(() => {
        copy.textContent = "Copié ✓"; copy.classList.add("done");
        setTimeout(() => { copy.textContent = "Copier"; copy.classList.remove("done"); }, 1500);
      });
      return;
    }
    const head = e.target.closest(".card-head");
    if (head) head.parentElement.classList.toggle("open");
  });

  document.getElementById("search").addEventListener("input", render);

  renderChips();
  render();
})();
