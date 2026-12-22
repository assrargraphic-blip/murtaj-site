/* MURTAJ — shared behaviour */
(function () {
  const S = window.SITE, P = window.PROJECTS || [];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------------- icons ---------------- */
  const I = {
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3a.4.4 0 0 0 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.6 11.6 0 0 0 4.4 3.9c1.6.7 2.3.8 3.1.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M19 12H5m6-6-6 6 6 6"/></svg>',
    arrowR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
    chev: '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    area: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M11 8v6M8 11h6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>',
    xsoc: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.7 3h3.1l-6.8 7.7L22 21h-6.3l-4.9-6.4L5.2 21H2l7.3-8.3L1.7 3h6.4l4.4 5.9zm-1.1 16.2h1.7L7.5 4.7H5.6z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    li: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5M3 9.5h4V21H3zm7 0h3.8v1.6h.1a4.2 4.2 0 0 1 3.8-2c4 0 4.8 2.7 4.8 6.1V21h-4v-5c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z"/></svg>',
    snap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3c3 0 5 2.2 5 5v2.3l1.8-.5c.6 0 .9.7.4 1.1l-2 1.3c.7 1.8 2 3 3.8 3.5-.3.8-1.4 1-2.5 1.2-.2.6-.2 1.3-.8 1.3-.8 0-1.6-.4-2.7 0-1 .4-1.7 1.8-3 1.8s-2-1.4-3-1.8c-1.1-.4-1.9 0-2.7 0-.6 0-.6-.7-.8-1.3-1.1-.2-2.2-.4-2.5-1.2 1.8-.5 3.1-1.7 3.8-3.5l-2-1.3c-.5-.4-.2-1.1.4-1.1l1.8.5V8c0-2.8 2-5 5-5Z"/></svg>',
    tt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v3.1a7 7 0 0 1-3.8-1.2v6.1A5.8 5.8 0 1 1 10.9 9v3.2a2.7 2.7 0 1 0 2.6 2.7V3z"/></svg>',
  };
  window.ICONS = I;

  /* ---------------- layout ---------------- */
  const page = document.body.dataset.page || "";
  const navItems = [
    { k: "home", t: "الرئيسية", h: "index.html" },
    { k: "projects", t: "مشاريعنا", h: "projects.html", sub: [
      { t: "جميع المشاريع", h: "projects.html" },
      { t: "خريطة المشاريع", h: "map.html" },
      ...P.map(p => ({ t: "مشروع " + p.name, h: p.url }))
    ]},
    { k: "about", t: "عن مرتاج", h: "about.html", sub: [
      { t: "من نحن", h: "about.html" },
      { t: "الرؤية والقيم", h: "about.html#values" },
      { t: "لماذا مرتاج", h: "index.html#why" }
    ]},
    { k: "media", t: "المركز الإعلامي", h: "index.html#news" },
    { k: "contact", t: "تواصل معنا", h: "contact.html" },
  ];
  const tel = "tel:" + S.phone, wa = "https://wa.me/" + S.whatsapp;

  const header = `
  <div class="topbar"><div class="container">
    <div class="tb-group"><a href="${tel}">${I.phone}<span dir="ltr">${S.phone}</span></a><a href="mailto:${S.email}" class="hide-m">${I.mail}${S.email}</a></div>
    <div class="tb-group"><a href="${wa}" target="_blank" rel="noopener">${I.wa}واتساب</a><a href="#" class="lang latin hide-m" title="English version (قريباً)">EN</a></div>
  </div></div>
  <header class="header ${document.body.dataset.header || ""}"><div class="container">
    <a class="logo" href="index.html" aria-label="مرتاج — الرئيسية"><img class="l-white" src="assets/img/logo-white.png" alt="شركة مرتاج للتطوير العقاري"><img class="l-dark" src="assets/img/logo-dark.png" alt="شركة مرتاج للتطوير العقاري"></a>
    <ul class="nav">${navItems.map(n => `<li><a href="${n.h}" class="${n.k === page ? "active" : ""}">${n.t}${n.sub ? I.chev : ""}</a>${n.sub ? `<div class="dropdown">${n.sub.map(s => `<a href="${s.h}">${s.t}</a>`).join("")}</div>` : ""}</li>`).join("")}</ul>
    <div class="h-actions">
      <a class="icon-btn" href="${tel}" aria-label="اتصل بنا">${I.phone}</a>
      <a class="btn btn-light" href="contact.html#register">سجّل اهتمامك</a>
      <button class="icon-btn burger" aria-label="القائمة">${I.menu}</button>
    </div>
  </div></header>
  <nav class="mnav" aria-label="القائمة">
    <div class="m-top"><img src="assets/img/logo-white.png" alt="مرتاج"><button class="icon-btn m-close" aria-label="إغلاق">${I.x}</button></div>
    <ul>${navItems.map(n => `<li><a href="${n.h}">${n.t}</a>${n.sub ? `<ul>${n.sub.map(s => `<li><a href="${s.h}">${s.t}</a></li>`).join("")}</ul>` : ""}</li>`).join("")}</ul>
    <div class="m-foot"><a class="btn btn-light" href="${tel}">${I.phone}اتصل بنا</a><a class="btn btn-ghost" href="${wa}" target="_blank" rel="noopener">${I.wa}واتساب</a></div>
  </nav>`;

  const footer = `
  <footer class="footer"><div class="container">
    <div class="f-grid">
      <div class="f-brand"><img src="assets/img/logo-white.png" alt="مرتاج"><p>نطوّر مجتمعات سكنية متكاملة تجمع بين الحداثة والهوية المحلية، وتنسجم مع مستهدفات رؤية السعودية 2030 في تحسين جودة الحياة.</p>
        <div class="socials"><a href="${S.social.x}" aria-label="X">${I.xsoc}</a><a href="${S.social.instagram}" aria-label="Instagram">${I.ig}</a><a href="${S.social.snapchat}" aria-label="Snapchat">${I.snap}</a><a href="${S.social.tiktok}" aria-label="TikTok">${I.tt}</a><a href="${S.social.linkedin}" aria-label="LinkedIn">${I.li}</a></div></div>
      <div><h4>مشاريعنا</h4><ul><li><a href="projects.html">جميع المشاريع</a></li><li><a href="map.html">خريطة المشاريع</a></li>${P.map(p => `<li><a href="${p.url}">${p.name} — ${p.city}</a></li>`).join("")}</ul></div>
      <div><h4>مرتاج</h4><ul><li><a href="about.html">من نحن</a></li><li><a href="about.html#values">الرؤية والقيم</a></li><li><a href="index.html#news">المركز الإعلامي</a></li><li><a href="contact.html">تواصل معنا</a></li></ul></div>
      <div class="f-contact"><h4>تواصل معنا</h4><ul>
        <li><a href="${tel}">${I.phone}<span dir="ltr">${S.phone}</span></a></li>
        <li><a href="${wa}" target="_blank" rel="noopener">${I.wa}واتساب</a></li>
        <li><a href="mailto:${S.email}">${I.mail}${S.email}</a></li>
        <li><a href="${S.offices[0].maps}" target="_blank" rel="noopener">${I.pin}${S.offices[0].addr}</a></li></ul></div>
    </div>
    <div class="f-bottom"><span>جميع الحقوق محفوظة © ${new Date().getFullYear()} ${S.nameAr} — ${S.domain}</span><nav><a href="#">سياسة الخصوصية</a><a href="#">الشروط والأحكام</a></nav></div>
  </div></footer>
  <a class="fab" href="${wa}" target="_blank" rel="noopener" aria-label="واتساب">${I.wa}</a>
  <div class="lb" role="dialog" aria-modal="true"><button class="lb-x" aria-label="إغلاق">${I.x}</button><button class="lb-p" aria-label="السابق">${I.arrowR}</button><img alt=""><button class="lb-n" aria-label="التالي">${I.arrow}</button><div class="lb-cap"></div></div>`;

  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", footer);
  document.body.classList.add("has-topbar");

  /* header state */
  const hd = $(".header");
  const onScroll = () => hd.classList.toggle("solid", scrollY > 60);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const mnav = $(".mnav");
  $(".burger").onclick = () => mnav.classList.add("open");
  $(".m-close").onclick = () => mnav.classList.remove("open");
  $$(".mnav a").forEach(a => a.addEventListener("click", () => mnav.classList.remove("open")));

  /* reveal */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  window.observeReveal = () => $$(".rv:not(.in)").forEach(el => io.observe(el));
  observeReveal();

  /* counters */
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.count, t0 = performance.now(), d = 1800;
    const step = t => { const k = Math.min(1, (t - t0) / d), v = Math.round(to * (1 - Math.pow(1 - k, 3))); el.textContent = v.toLocaleString("en-US"); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .4 });
  $$("[data-count]").forEach(el => cio.observe(el));

  /* hero slider */
  const slides = $$(".hero-slide");
  if (slides.length) {
    const dots = $(".hero-dots"); let i = 0, tm;
    slides.forEach((_, k) => dots.insertAdjacentHTML("beforeend", `<button aria-label="شريحة ${k + 1}"><span></span></button>`));
    const go = n => {
      slides[i].classList.remove("active"); dots.children[i].classList.remove("active");
      i = (n + slides.length) % slides.length;
      slides[i].classList.add("active"); const b = dots.children[i]; b.classList.remove("active"); void b.offsetWidth; b.classList.add("active");
      $$("[data-slide-text]").forEach(t => t.hidden = +t.dataset.slideText !== i);
      clearTimeout(tm); tm = setTimeout(() => go(i + 1), 6000);
    };
    [...dots.children].forEach((b, k) => b.onclick = () => go(k));
    go(0);
  }

  /* lightbox */
  const lb = $(".lb"), lbImg = $(".lb img"), lbCap = $(".lb-cap"); let lbSet = [], lbI = 0;
  const lbShow = () => { lbImg.src = lbSet[lbI].src; lbCap.textContent = lbSet[lbI].cap || ""; };
  window.openLightbox = (set, k) => { lbSet = set; lbI = k; lbShow(); lb.classList.add("open"); };
  $(".lb-x").onclick = () => lb.classList.remove("open");
  $(".lb-n").onclick = () => { lbI = (lbI + 1) % lbSet.length; lbShow(); };
  $(".lb-p").onclick = () => { lbI = (lbI - 1 + lbSet.length) % lbSet.length; lbShow(); };
  lb.onclick = e => { if (e.target === lb) lb.classList.remove("open"); };
  addEventListener("keydown", e => { if (!lb.classList.contains("open")) return; if (e.key === "Escape") lb.classList.remove("open"); if (e.key === "ArrowLeft") $(".lb-n").click(); if (e.key === "ArrowRight") $(".lb-p").click(); });
  document.addEventListener("click", e => {
    const f = e.target.closest("[data-lb]"); if (!f) return;
    const grp = $$(`[data-lb="${f.dataset.lb}"]`);
    const set = grp.map(g => ({ src: g.dataset.full || g.querySelector("img").src, cap: g.dataset.cap || "" }));
    openLightbox(set, grp.indexOf(f));
  });

  /* ---------------- project helpers ---------------- */
  const regions = (window.KSA_MAP && KSA_MAP.regions) || {};
  const card = (p, cls = "") => `
    <a class="proj-card rv ${cls}" href="${p.url}" data-city="${p.city}" data-types="${p.types.join("|")}" data-status="${p.statusKey}">
      <div class="pc-img"><img src="${p.img}" alt="مشروع ${p.name}" loading="lazy"><span class="status">${p.status}</span></div>
      <div class="pc-body">
        <div class="pc-title"><b>${p.name}</b><span class="latin">${p.en}</span></div>
        <div class="pc-meta"><span>${I.pin}${p.city} — ${p.district}</span><span>${I.home}${p.types.join(" • ")}</span><span>${I.layers}${p.models} نماذج</span><span>${I.area}${p.areaFrom}–${p.areaTo} م²</span></div>
        <div class="pc-foot"><span>${p.tagline}</span><span class="link-arrow">اكتشف المشروع ${I.arrow}</span></div>
      </div></a>`;
  const soonCard = `<div class="proj-card soon rv"><img src="assets/img/mark-dark.png" alt=""><b class="h-2">مشاريع قادمة</b><p>نعمل على مجتمعات جديدة في مناطق المملكة. سجّل اهتمامك ليصلك كل جديد أولاً.</p><a class="btn btn-ghost" style="margin-top:18px" href="contact.html#register">سجّل اهتمامك</a></div>`;
  window.MURTAJ = { card, soonCard };

  /* ribbon */
  const rib = $(".ribbon .container");
  if (rib) {
    rib.innerHTML = P.map(p => `<a class="rib-item" href="${p.url}"><img src="${p.thumb}" alt=""><div><b>${p.name}</b><small>${p.city} • ${p.types.join(" / ")}</small><span class="tag">${p.models} نماذج</span></div></a>`).join("")
      + `<a class="rib-item soon" href="contact.html#register"><img src="assets/img/palm.jpg" alt=""><div><b>قريباً</b><small>مشاريع جديدة في مناطق المملكة</small><span class="tag">سجّل اهتمامك</span></div></a>`;
  }

  /* projects grid + filters */
  const grid = $("#projGrid");
  if (grid) {
    const feature = grid.dataset.feature === "1";
    const render = (city = "all", type = "all") => {
      const list = P.filter(p => (city === "all" || p.city === city) && (type === "all" || p.types.includes(type)));
      grid.innerHTML = list.map((p, k) => card(p, feature && k === 0 ? "feature" : "")).join("") + soonCard;
      observeReveal();
    };
    const sType = $("#sType"), sCity = $("#sCity"), sStatus = $("#sStatus");
    if (sType) {
      const opt = (arr, all) => `<option value="all">${all}</option>` + arr.map(v => `<option value="${v}">${v}</option>`).join("");
      sType.innerHTML = opt([...new Set(P.flatMap(p => p.types))], "نوع العقار");
      sCity.innerHTML = opt([...new Set(P.map(p => p.city))], "المدينة");
      sStatus.innerHTML = opt([...new Set(P.map(p => p.status))], "البحث حسب الحالة");
      const run = () => {
        const t = sType.value, c = sCity.value, st = sStatus.value;
        const list = P.filter(p => (t === "all" || p.types.includes(t)) && (c === "all" || p.city === c) && (st === "all" || p.status === st));
        grid.innerHTML = (list.length ? list.map(p => card(p)).join("") : `<div class="empty">لا توجد مشاريع مطابقة للبحث</div>`) + soonCard;
        observeReveal();
      };
      [sType, sCity, sStatus].forEach(x => x.addEventListener("change", run));
    }
    render();
  }

  /* ---------------- forms (no backend: sends via WhatsApp / email) ---------------- */
  $$("form[data-lead]").forEach(f => f.addEventListener("submit", e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f).entries());
    const lines = Object.entries(d).filter(([, v]) => v).map(([k, v]) => `${(f.querySelector(`[name="${k}"]`).dataset.label || k)}: ${v}`);
    const text = `طلب ${f.dataset.lead} — موقع ${S.domain}\n` + lines.join("\n");
    $(".form-msg", f).classList.add("show");
    window.open("https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(text), "_blank");
    f.reset();
  }));
})();
