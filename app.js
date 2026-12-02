/* Monta a página a partir de data.js. Não precisa editar este arquivo para trocar conteúdo. */
(function () {
  var D = window.PORTFOLIO;
  if (!D) { document.body.innerHTML = "<p style='padding:2rem'>Arquivo data.js não encontrado.</p>"; return; }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function safeUrl(u) {
    u = String(u || "").trim();
    return /^(https?:|mailto:|tel:|#|[\w./-]+$)/i.test(u) ? esc(u) : "";
  }
  function $(id) { return document.getElementById(id); }
  function set(id, html) { var el = $(id); if (el) el.innerHTML = html; }
  function show(id, on) { var el = $(id); if (el) el.hidden = !on; }
  function tags(list) { return (list || []).map(function (t) { return "<span class='chip'>" + esc(t) + "</span>"; }).join(""); }

  var p = D.perfil || {}, c = D.contato || {};

  document.title = (D.site && D.site.titulo) || p.nome;
  var md = document.querySelector("meta[name=description]");
  if (md && D.site) md.setAttribute("content", D.site.descricao || "");

  // Topo
  set("brand", esc(p.nome));
  var avatar = p.foto
    ? "<img src='" + safeUrl(p.foto) + "' alt='Foto de " + esc(p.nome) + "'>"
    : "<span class='ph-initials'>" + esc(p.iniciais || "") + "</span>";
  set("avatar", avatar);
  set("hero-name", esc(p.nome));
  set("hero-role", esc(p.cargo));
  set("hero-phrase", esc(p.frase));
  show("hero-phrase", !!p.frase);
  set("hero-meta", [p.local, p.disponivel].filter(Boolean).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join(""));

  var actions = "";
  if (c.email) actions += "<a class='btn primary' href='mailto:" + esc(c.email) + "'>Falar comigo</a>";
  actions += "<button type='button' class='btn' data-export>Exportar currículo (PDF)</button>";
  if (p.curriculo) actions += "<a class='btn' href='" + safeUrl(p.curriculo) + "' download>Baixar currículo</a>";
  if (c.linkedin) actions += "<a class='btn' href='" + safeUrl(c.linkedin) + "' target='_blank' rel='noopener'>LinkedIn</a>";
  if (c.github) actions += "<a class='btn' href='" + safeUrl(c.github) + "' target='_blank' rel='noopener'>GitHub</a>";
  set("hero-actions", actions);

  // Sobre
  set("sobre-texto", (D.sobre || []).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join(""));
  set("sobre-lista", (D.sobreLista || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join(""));
  show("sobre-lista-wrap", (D.sobreLista || []).length);
  set("numeros", (D.numeros || []).map(function (n) {
    return "<div class='stat'><strong>" + esc(n.valor) + "</strong><span>" + esc(n.rotulo) + "</span></div>";
  }).join(""));

  // Competências
  set("competencias", (D.competencias || []).map(function (g) {
    return "<div class='card'><h3>" + esc(g.grupo) + "</h3><div class='chips'>" + tags(g.itens) + "</div></div>";
  }).join(""));

  // Produtos
  set("produtos", (D.produtos || []).map(function (x) {
    var link = x.link ? "<a class='btn small' href='" + safeUrl(x.link) + "' target='_blank' rel='noopener'>" + esc(x.rotuloLink || "Ver projeto") + "</a>" : "";
    return "<article class='card product'><span class='kicker'>" + esc(x.tag) + "</span><h3>" + esc(x.nome) + "</h3><p>" + esc(x.texto) +
      "</p><div class='chips'>" + tags(x.tecnologias) + "</div>" + link + "</article>";
  }).join(""));

  // Experiência
  set("experiencia", (D.experiencia || []).map(function (e) {
    var items = (e.itens || []).map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("");
    return "<article class='tl-item'><div class='tl-head'><div><h3>" + esc(e.cargo) + "</h3><p class='org'>" + esc(e.organizacao) +
      "</p></div><span class='date'>" + esc(e.periodo) + "</span></div>" +
      (e.obs ? "<p class='obs'>" + esc(e.obs) + "</p>" : "") + "<ul>" + items + "</ul></article>";
  }).join(""));

  // Pesquisas
  set("pesquisas", (D.pesquisas || []).map(function (x) {
    return "<article class='card'><h3>" + esc(x.titulo) + "</h3><p>" + esc(x.texto) + "</p></article>";
  }).join(""));

  // Outros projetos (GitHub)
  set("outros", (D.outros || []).map(function (x) {
    var url = x.repo ? "https://github.com/joao123-sketch/" + encodeURIComponent(x.repo) : (x.link || "");
    var more = url ? "<a class='more' href='" + safeUrl(url) + "' target='_blank' rel='noopener'>Ver no GitHub &rarr;</a>" : "";
    return "<article class='card compact'><h3>" + esc(x.nome) + "</h3><p>" + esc(x.texto) + "</p>" + more + "</article>";
  }).join(""));

  // Formação
  set("formacao", (D.formacao || []).map(function (f) {
    return "<article class='tl-item'><div class='tl-head'><div><h3>" + esc(f.titulo) + "</h3><p class='org'>" + esc(f.local) +
      "</p></div><span class='date'>" + esc(f.periodo) + "</span></div></article>";
  }).join(""));
  set("cursos", tags(D.cursos));

  // Contato
  function shortUrl(u) { try { return decodeURIComponent(String(u).replace(/^https?:\/\//, "").replace(/\/$/, "")); } catch (e) { return String(u); } }
  function digits(t) { return String(t || "").replace(/\D/g, ""); }
  var rows = [];
  if (c.email) rows.push(["E-mail", "<a href='mailto:" + esc(c.email) + "'>" + esc(c.email) + "</a>"]);
  if (c.telefone) rows.push(["Telefone", "<a href='tel:+55" + digits(c.telefone) + "'>" + esc(c.telefone) + "</a>"]);
  if (c.whatsapp) rows.push(["WhatsApp", "<a href='" + safeUrl(c.whatsapp) + "' target='_blank' rel='noopener'>Chamar no WhatsApp</a>"]);
  if (c.instagram) rows.push(["Instagram", "<a href='" + safeUrl(c.instagram) + "' target='_blank' rel='noopener'>@" + esc(String(c.instagram).replace(/\/+$/, "").split("/").pop()) + "</a>"]);
  if (c.linkedin) rows.push(["LinkedIn", "<a href='" + safeUrl(c.linkedin) + "' target='_blank' rel='noopener'>Ver perfil</a>"]);
  if (c.github) rows.push(["GitHub", "<a href='" + safeUrl(c.github) + "' target='_blank' rel='noopener'>github.com/joao123-sketch</a>"]);
  if (c.site) rows.push(["Site", "<a href='" + safeUrl(c.site) + "' target='_blank' rel='noopener'>" + esc(shortUrl(c.site)) + "</a>"]);
  if (c.endereco) rows.push(["Endereço", esc(c.endereco)]);
  set("contato-links", rows.map(function (r) {
    return "<div class='crow'><span class='clabel'>" + r[0] + "</span><span class='cval'>" + r[1] + "</span></div>";
  }).join("") + "<div class='actions center-actions' style='margin-top:22px'><button type='button' class='btn primary' data-export>Exportar currículo (PDF)</button></div>");
  set("rodape", "&copy; " + new Date().getFullYear() + " " + esc(p.nome));

  // Currículo (aparece só ao imprimir / exportar em PDF)
  function rli(list) { return "<ul>" + (list || []).map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul>"; }
  var cv = "<header class='cv-head'><div><span class='cv-kicker'>" + esc(p.cargo) + "</span><h1>" + esc(p.nome) + "</h1><ul class='cv-contact'>" +
    (c.endereco ? "<li><b>Endereço</b>" + esc(c.endereco) + "</li>" : "") +
    (c.telefone ? "<li><b>Telefone</b>" + esc(c.telefone) + "</li>" : "") +
    (c.email ? "<li><b>E-mail</b>" + esc(c.email) + "</li>" : "") +
    (c.site ? "<li><b>Site</b>" + esc(shortUrl(c.site)) + "</li>" : "") +
    (c.linkedin ? "<li class='wide'><b>LinkedIn</b>" + esc(shortUrl(c.linkedin)) + "</li>" : "") +
    (c.github ? "<li><b>GitHub</b>" + esc(shortUrl(c.github)) + "</li>" : "") +
    "</ul></div>" + (p.foto ? "<img src='" + safeUrl(p.foto) + "' alt=''>" : "") + "</header>";
  if (D.resumo) cv += "<h2><i>01</i>Resumo</h2><p>" + esc(D.resumo) + "</p>";
  cv += "<h2><i>02</i>Experiência</h2>" + (D.experiencia || []).map(function (e) {
    return "<div class='cv-item'><div class='cv-row'><strong>" + esc(e.cargo) + "</strong><span>" + esc(e.periodo) + "</span></div><div class='cv-org'>" +
      esc(e.organizacao) + (e.obs ? " · " + esc(e.obs) : "") + "</div>" + rli(e.itens) + "</div>";
  }).join("");
  cv += "<h2><i>03</i>Formação</h2>" + (D.formacao || []).map(function (f) {
    return "<div class='cv-row'><strong>" + esc(f.titulo) + " · " + esc(f.local) + "</strong><span>" + esc(f.periodo) + "</span></div>";
  }).join("");
  cv += "<h2><i>04</i>Competências</h2>" + (D.competencias || []).map(function (g) {
    return "<p><strong>" + esc(g.grupo) + ":</strong> " + (g.itens || []).map(esc).join(", ") + "</p>";
  }).join("");
  if ((D.produtos || []).length) cv += "<h2><i>05</i>Projetos próprios</h2>" + D.produtos.map(function (x) {
    return "<p><strong>" + esc(x.nome) + ":</strong> " + esc(x.texto) + "</p>";
  }).join("");
  if ((D.pesquisas || []).length) cv += "<h2><i>06</i>Pesquisas</h2>" + D.pesquisas.map(function (x) {
    return "<p><strong>" + esc(x.titulo) + ".</strong> " + esc(x.texto) + "</p>";
  }).join("");
  if ((D.cursos || []).length) cv += "<h2><i>07</i>Cursos</h2><p>" + D.cursos.map(esc).join(" · ") + "</p>";
  set("resume", cv);

  // Botões de exportar
  Array.prototype.forEach.call(document.querySelectorAll("[data-export]"), function (b) {
    b.addEventListener("click", function () { window.print(); });
  });

  // Esconde seções vazias
  [["sec-produtos", D.produtos], ["sec-experiencia", D.experiencia], ["sec-pesquisas", D.pesquisas],
   ["sec-outros", D.outros], ["sec-formacao", D.formacao], ["sec-competencias", D.competencias]].forEach(function (s) {
    show(s[0], s[1] && s[1].length);
    var link = document.querySelector("nav a[href='#" + s[0] + "']");
    if (link) link.hidden = !(s[1] && s[1].length);
  });
})();
