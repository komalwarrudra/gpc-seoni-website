(function () {
  const D = window.GPC_DATA;
  if (!D) return;

  // ---------- Sticky Header & Scroll Spy ----------
  const header = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".main-nav a[href^='#']:not(.header-cta)"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 24);
    const y = window.scrollY + 140;
    let activeId = "";
    sections.forEach((sec) => {
      if (sec.offsetTop <= y) activeId = sec.id;
    });
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Mobile Drawer ----------
  const mobileToggle = document.getElementById("mobile-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  function setDrawer(open) {
    mobileDrawer.classList.toggle("open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    mobileToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }
  mobileToggle.addEventListener("click", () => setDrawer(true));
  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", () => setDrawer(false));
  });

  // ---------- Render Departments ----------
  const deptGrid = document.getElementById("dept-grid");
  const humContainer = document.getElementById("humanities-container");
  const engDepts = D.departments.filter((d) => d.id !== "humanities");
  const humDept = D.departments.find((d) => d.id === "humanities");

  deptGrid.innerHTML = engDepts
    .map(
      (dept) => `
      <article class="dept-card">
        <div class="dept-media">
          <img src="${dept.image}" alt="${dept.name} students and classroom at GPC Seoni" />
          <span class="dept-code">${dept.code}</span>
        </div>
        <div class="dept-body">
          <div class="dept-meta">
            <span>${dept.established}</span>
            <span class="tabular">${dept.intake} Seats · ${dept.duration}</span>
          </div>
          <h3>${dept.name}</h3>
          <p>${dept.headNote}</p>
          <div class="dept-footer">
            <span class="dept-head">HOD / Lead: <strong>${dept.head}</strong></span>
            <button class="text-link" style="background:none;border-top:none;border-left:none;border-right:none;padding-left:0;padding-right:0;" data-open-dept="${dept.id}">
              Faculty &amp; Labs →
            </button>
          </div>
        </div>
      </article>`
    )
    .join("");

  if (humDept) {
    humContainer.innerHTML = `
      <div class="dept-humanities-bar">
        <div>
          <span style="font-size:11.5px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:var(--accent);">Foundation Department · Applied Sciences</span>
          <h3>${humDept.name}</h3>
          <p>${humDept.headNote} Includes dedicated Physics, Chemistry, and Communication Language Labs.</p>
        </div>
        <button class="btn btn-outline" data-open-dept="humanities">View Faculty &amp; Labs</button>
      </div>`;
  }

  // ---------- Department Detail Modal ----------
  const deptModal = document.getElementById("dept-modal");
  const deptModalTitle = document.getElementById("dept-modal-title");
  const deptModalMeta = document.getElementById("dept-modal-meta");
  const deptModalTabs = document.getElementById("dept-modal-tabs");
  const deptModalBody = document.getElementById("dept-modal-body");
  let currentDept = null;
  let currentDeptTab = "overview";

  function renderDeptTab() {
    if (!currentDept) return;
    Array.from(deptModalTabs.children).forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === currentDeptTab);
    });
    if (currentDeptTab === "overview") {
      deptModalBody.innerHTML = `
        <img src="${currentDept.image}" alt="${currentDept.name}" style="width:100%;max-height:280px;object-fit:cover;border-radius:3px;margin-bottom:20px;" />
        <p style="font-size:15.5px;line-height:1.7;color:var(--ink-secondary);margin-top:0;">${currentDept.overview}</p>
        <div style="background:var(--bg-warm);padding:16px 20px;border-left:3px solid var(--accent);margin:20px 0;">
          <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--ink-muted);margin-bottom:4px;">Outcomes Snapshot</div>
          <strong style="font-size:15px;color:var(--ink);">${currentDept.placementSummary}</strong>
        </div>
        <h4 style="font-family:var(--font-serif);font-size:19px;margin:22px 0 10px;">Department Highlights</h4>
        <ul class="vm-list">${currentDept.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>
        ${currentDept.headPhoto ? `
          <div style="display:flex;gap:16px;align-items:center;margin-top:24px;padding-top:20px;border-top:1px solid var(--line);">
            <img src="${currentDept.headPhoto}" alt="${currentDept.head}" style="width:68px;height:68px;object-fit:cover;object-position:center top;border-radius:3px;" />
            <div>
              <strong style="font-family:var(--font-serif);font-size:18px;display:block;">${currentDept.head}</strong>
              <span style="font-size:13px;color:var(--ink-muted);">In-charge Head of Department · ${currentDept.name}</span>
            </div>
          </div>` : ""}
      `;
    } else if (currentDeptTab === "faculty") {
      deptModalBody.innerHTML = `
        <p style="font-size:13.5px;color:var(--ink-muted);margin-top:0;">Faculty &amp; instructional staff roster sourced from gpcseoni.in department records.</p>
        <div class="data-table-wrap">
          <table class="member-table">
            <thead>
              <tr><th>Name</th><th>Designation</th><th>Qualification</th><th>Experience</th></tr>
            </thead>
            <tbody>
              ${currentDept.faculty
                .map(
                  (f) => `
                  <tr>
                    <td>${f.name}</td>
                    <td>${f.role}</td>
                    <td>${f.qual}</td>
                    <td class="tabular">${f.exp}</td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `;
    } else if (currentDeptTab === "labs") {
      deptModalBody.innerHTML = `
        <p style="font-size:13.5px;color:var(--ink-muted);margin-top:0;">Laboratories and workshops supporting practical diploma coursework.</p>
        ${currentDept.labs
          .map(
            (l) => `
            <div class="lab-item">
              <h4>${l.name}</h4>
              <p>${l.detail}</p>
            </div>`
          )
          .join("")}
      `;
    }
  }

  function openDeptModal(id) {
    currentDept = D.departments.find((d) => d.id === id);
    if (!currentDept) return;
    currentDeptTab = "overview";
    deptModalTitle.textContent = currentDept.name;
    deptModalMeta.textContent = `${currentDept.code} · ${currentDept.established} · ${currentDept.intake} Seats`;
    deptModalTabs.innerHTML = [
      ["overview", "Overview"],
      ["faculty", `Faculty (${currentDept.faculty.length})`],
      ["labs", `Laboratories (${currentDept.labs.length})`]
    ]
      .map(([k, lbl]) => `<button class="modal-tab" role="tab" data-tab="${k}">${lbl}</button>`)
      .join("");
    deptModalTabs.querySelectorAll(".modal-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentDeptTab = btn.dataset.tab;
        renderDeptTab();
      });
    });
    renderDeptTab();
    deptModal.classList.add("open");
    deptModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDeptModal() {
    deptModal.classList.remove("open");
    deptModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-open-dept]");
    if (trigger) {
      e.preventDefault();
      openDeptModal(trigger.dataset.openDept);
    }
  });
  document.getElementById("dept-modal-close").addEventListener("click", closeDeptModal);
  deptModal.addEventListener("click", (e) => {
    if (e.target === deptModal) closeDeptModal();
  });

  // ---------- Interactive 5-Year Placement Chart & Table ----------
  let selectedYearIdx = 3; // Default to peak year 2022–23
  const yearTabsEl = document.getElementById("placement-year-tabs");
  const trendChartEl = document.getElementById("placement-trend-chart");
  const tableBodyEl = document.getElementById("placement-table-body");
  const yearLabelEl = document.getElementById("selected-year-label");
  const yearSummaryEl = document.getElementById("placement-year-summary");

  function renderPlacementChart() {
    const maxVal = Math.max(...D.placements.map((p) => p.totalPlaced), 120);
    const barW = 54;
    const gap = 28;
    const padL = 36;
    const padB = 34;
    const padT = 26;
    const chartH = 190;
    const totalW = padL + D.placements.length * (barW + gap) + 10;

    const bars = D.placements
      .map((p, i) => {
        const x = padL + i * (barW + gap);
        const h = Math.round((p.totalPlaced / maxVal) * chartH);
        const y = padT + (chartH - h);
        const active = i === selectedYearIdx;
        const fill = active ? "#d9a75f" : "#3a5063";
        return `
          <g style="cursor:pointer" data-year-idx="${i}">
            <rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="2" fill="${fill}" />
            <text x="${x + barW / 2}" y="${y - 8}" text-anchor="middle" fill="${active ? "#f0ca8e" : "#cbd3da"}" font-size="12.5" font-weight="700" font-family="Plus Jakarta Sans, sans-serif">${p.totalPlaced}</text>
            <text x="${x + barW / 2}" y="${padT + chartH + 20}" text-anchor="middle" fill="${active ? "#ffffff" : "#9aa6b2"}" font-size="11.5" font-weight="${active ? "700" : "500"}" font-family="Plus Jakarta Sans, sans-serif">${p.year}</text>
          </g>`;
      })
      .join("");

    const ticks = [0, 40, 80, 120]
      .map((v) => {
        const y = padT + chartH - Math.round((v / maxVal) * chartH);
        return `
          <line x1="${padL - 8}" y1="${y}" x2="${totalW - 6}" y2="${y}" stroke="rgba(255,255,255,0.09)" stroke-dasharray="${v === 0 ? "0" : "3 3"}" />
          <text x="${padL - 12}" y="${y + 4}" text-anchor="end" fill="#8292a0" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">${v}</text>`;
      })
      .join("");

    trendChartEl.innerHTML = `
      <svg viewBox="0 0 ${totalW} ${padT + chartH + padB}" class="svg-chart" role="img" aria-label="Bar chart of students placed per year from 2019-20 to 2023-24">
        ${ticks}
        ${bars}
      </svg>
      <p style="font-size:12px;color:rgba(247,244,238,0.62);margin:10px 0 0;">Click any bar or year tab to inspect branch-wise statistics and recruiters. Source: official signed Placementdata.pdf.</p>
    `;
    trendChartEl.querySelectorAll("[data-year-idx]").forEach((g) => {
      g.addEventListener("click", () => {
        selectedYearIdx = Number(g.dataset.yearIdx);
        renderPlacements();
      });
    });
  }

  function renderPlacements() {
    const row = D.placements[selectedYearIdx];
    const peak = Math.max(...row.branches.map((b) => b.high)).toFixed(2);
    yearLabelEl.textContent = row.year;
    yearSummaryEl.innerHTML = `<strong class="tabular">${row.totalPlaced}</strong> students placed · <strong class="tabular">${row.companiesVisited}</strong> company visits · Peak offer <strong class="tabular">${peak} LPA</strong>`;

    yearTabsEl.innerHTML = D.placements
      .map(
        (p, i) =>
          `<button class="year-tab ${i === selectedYearIdx ? "active" : ""}" role="tab" aria-selected="${i === selectedYearIdx}" data-y="${i}">${p.year}</button>`
      )
      .join("");
    yearTabsEl.querySelectorAll(".year-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedYearIdx = Number(btn.dataset.y);
        renderPlacements();
      });
    });

    tableBodyEl.innerHTML = row.branches
      .map(
        (b) => `
        <tr>
          <td><strong>${b.name}</strong></td>
          <td class="tabular">${b.placed}</td>
          <td class="tabular">${b.companies}</td>
          <td class="tabular">${b.high.toFixed(2)}</td>
          <td class="tabular">${b.avg.toFixed(2)}</td>
          <td class="recruiters-cell">${b.recruiters}</td>
        </tr>`
      )
      .join("");

    renderPlacementChart();
  }

  document.getElementById("recruiters-list").innerHTML = D.recruiters
    .map((r) => `<span class="recruiter-item">${r}</span>`)
    .join("");
  renderPlacements();

  // ---------- Syllabus & Scholarships ----------
  document.getElementById("syllabus-list").innerHTML = D.syllabusLinks
    .map(
      (s) => `
      <a href="${s.url}" target="_blank" rel="noopener" class="syllabus-row">
        <span><span class="syllabus-sno tabular">${s.sno}</span>${s.title}</span>
        <span style="color:var(--accent);font-weight:600;flex-shrink:0;">↗</span>
      </a>`
    )
    .join("");

  document.getElementById("scholarship-grid").innerHTML = D.scholarships
    .map(
      (sc) => `
      <a href="${sc.url}" target="_blank" rel="noopener" class="scholarship-card">
        <div>
          <h4>${sc.name}</h4>
          <p>${sc.audience}</p>
        </div>
        <span class="text-link">Guidelines ↗</span>
      </a>`
    )
    .join("");

  // ---------- Notices & Document Preview Modal ----------
  const docModal = document.getElementById("doc-modal");
  const docModalTitle = document.getElementById("doc-modal-title");
  const docModalBody = document.getElementById("doc-modal-body");

  function openDocModal(title, url, type) {
    const cleanUrl = safeUrl(url);
    if (!cleanUrl) return;
    const safeTitle = escapeHtml(title);
    const safeHref = escapeHtml(cleanUrl);
    docModalTitle.textContent = title;
    if (type === "pdf") {
      docModalBody.innerHTML = `
        <iframe src="${safeHref}" title="${safeTitle}" style="width:100%;height:68vh;border:none;background:#fff;"></iframe>
        <div style="margin-top:14px;"><a href="${safeHref}" target="_blank" rel="noopener" class="btn btn-dark">Open PDF in New Tab ↗</a></div>`;
    } else {
      docModalBody.innerHTML = `
        <img src="${safeHref}" alt="${safeTitle}" style="max-width:100%;max-height:70vh;margin:0 auto;border:1px solid var(--line);background:#fff;" />
        <div style="margin-top:14px;"><a href="${safeHref}" target="_blank" rel="noopener" class="btn btn-dark">Open Full Resolution ↗</a></div>`;
    }
    docModal.classList.add("open");
    docModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDocModal() {
    docModal.classList.remove("open");
    docModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  document.getElementById("doc-modal-close").addEventListener("click", closeDocModal);
  docModal.addEventListener("click", (e) => {
    if (e.target === docModal) closeDocModal();
  });

  // ---------- Safe HTML & URL helpers ----------
  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(value) {
    const raw = String(value ?? "").trim();
    if (!raw) return "";
    if (/^\s*(javascript|data|vbscript):/i.test(raw)) return "";
    if (/^https?:\/\//i.test(raw)) return raw;
    if (raw.startsWith("//")) return "";
    return raw;
  }

  function buildCardAction(item) {
    const url = safeUrl(item.docUrl);
    if (!url) return "";
    const type = item.type || "image";
    const label = escapeHtml(item.docLabel || "View Attachment");

    if (type === "pdf" || type === "image") {
      return `
        <button class="text-link" style="background:none;border-top:none;border-left:none;border-right:none;padding-left:0;padding-right:0;" data-doc-url="${escapeHtml(url)}" data-doc-title="${escapeHtml(item.title)}" data-doc-type="${escapeHtml(type)}">
          ${label} →
        </button>`;
    }

    return `<a href="${escapeHtml(url)}" target="_blank" rel="noopener" class="text-link">${label} ↗</a>`;
  }

  function renderNoticeCard(n) {
    return `
      <article class="notice-card">
        <div>
          <div class="notice-meta">
            <span class="notice-cat">${escapeHtml(n.category || "General")}</span>
            <span style="color:var(--line-strong);">|</span>
            <span class="notice-date">${escapeHtml(n.date || "")}</span>
          </div>
          <h3>${escapeHtml(n.title)}</h3>
          ${n.summary ? `<p>${escapeHtml(n.summary)}</p>` : ""}
        </div>
        <div>${buildCardAction(n)}</div>
      </article>`;
  }

  const heroHighlightsEl = document.getElementById("hero-highlights");
  const noticesGrid = document.getElementById("notices-grid");
  const eventsGrid = document.getElementById("events-grid");

  function renderHeroHighlights(items) {
    if (!heroHighlightsEl || !Array.isArray(items) || !items.length) return;
    heroHighlightsEl.innerHTML = items
      .slice(0, 3)
      .map((n) => {
        const sub = n.summary
          ? n.summary.length > 88
            ? `${n.summary.slice(0, 85).trim()}…`
            : n.summary
          : `${n.category || "Notice"} · ${n.date || ""}`;
        return `
          <div class="hero-aside-item">
            <strong>${escapeHtml(n.title)}</strong>
            <span>${escapeHtml(sub)}</span>
          </div>`;
      })
      .join("");
  }

  function renderNotices(items) {
    noticesGrid.innerHTML = items.map(renderNoticeCard).join("");
    renderHeroHighlights(items);
  }

  function renderEvents(items) {
    if (!eventsGrid) return;
    eventsGrid.innerHTML = items.map(renderNoticeCard).join("");
  }

  // Render static defaults immediately for instant paint & static hosting fallback
  renderNotices(D.notices || []);
  renderEvents(D.events || []);

  // Hydrate live Notice Board & Event Board from PHP/MySQL backend when available
  async function loadLiveBoard(endpoint, onItems) {
    if (window.location.protocol === "file:") return;
    try {
      const res = await fetch(endpoint, { headers: { Accept: "application/json" }, cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (data && data.ok && Array.isArray(data.items) && data.items.length > 0) {
        onItems(data.items);
      }
    } catch (_) {
      // Static preview or backend offline — keep default data.js entries
    }
  }

  loadLiveBoard("admin/get_notices.php", renderNotices);
  loadLiveBoard("admin/get_events.php", renderEvents);

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-doc-url]");
    if (btn) {
      e.preventDefault();
      openDocModal(btn.dataset.docTitle, btn.dataset.docUrl, btn.dataset.docType || "image");
    }
  });

  // ---------- Committees Tabs ----------
  let activeCommitteeId = D.committees[0].id;
  const committeeTabsEl = document.getElementById("committee-tabs");
  const committeePanelEl = document.getElementById("committee-panel");

  function renderCommittees() {
    const c = D.committees.find((x) => x.id === activeCommitteeId);
    committeeTabsEl.innerHTML = D.committees
      .map(
        (item) =>
          `<button class="committee-tab ${item.id === activeCommitteeId ? "active" : ""}" role="tab" aria-selected="${item.id === activeCommitteeId}" data-cid="${item.id}">${item.title}</button>`
      )
      .join("");
    committeeTabsEl.querySelectorAll(".committee-tab").forEach((b) => {
      b.addEventListener("click", () => {
        activeCommitteeId = b.dataset.cid;
        renderCommittees();
      });
    });

    committeePanelEl.innerHTML = `
      <div class="committee-head">
        <div>
          <h3>${c.title}</h3>
          <div class="committee-ref">${c.orderRef}</div>
          <p class="committee-statute">${c.statute}</p>
        </div>
        <button class="btn btn-outline" data-doc-url="${c.docUrl}" data-doc-title="${c.title} — Signed Order" data-doc-type="image">View Signed Order</button>
      </div>
      <div class="data-table-wrap">
        <table class="member-table">
          <thead><tr><th>Member(s)</th><th>Department / Affiliation</th><th>Role</th></tr></thead>
          <tbody>
            ${c.members.map((m) => `<tr><td>${m[0]}</td><td>${m[1]}</td><td>${m[2]}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
  }
  renderCommittees();

  // ---------- Gallery & Lightbox ----------
  let galleryFilter = "all";
  let visibleGallery = [...D.gallery];
  let lightboxIdx = 0;

  const galleryGrid = document.getElementById("gallery-grid");
  const lightboxModal = document.getElementById("lightbox-modal");
  const lbImg = document.getElementById("lightbox-img");
  const lbTitle = document.getElementById("lightbox-title");
  const lbCap = document.getElementById("lightbox-caption");

  function renderGallery() {
    visibleGallery = galleryFilter === "all" ? D.gallery : D.gallery.filter((g) => g.cat === galleryFilter);
    galleryGrid.innerHTML = visibleGallery
      .map(
        (item, i) => `
        <button class="gallery-item" data-lb-idx="${i}" aria-label="View ${item.title}">
          <img src="${item.src}" alt="${item.title} — ${item.caption}" />
          <div class="gallery-caption">
            <strong>${item.title}</strong>
            <span>${item.cat.charAt(0).toUpperCase() + item.cat.slice(1)}</span>
          </div>
        </button>`
      )
      .join("");
    galleryGrid.querySelectorAll(".gallery-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        lightboxIdx = Number(btn.dataset.lbIdx);
        updateLightbox();
        lightboxModal.classList.add("open");
        lightboxModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      });
    });
  }

  function updateLightbox() {
    const item = visibleGallery[lightboxIdx];
    if (!item) return;
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbTitle.textContent = item.title;
    lbCap.textContent = `${item.caption} (${lightboxIdx + 1} / ${visibleGallery.length})`;
  }

  function closeLightbox() {
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.getElementById("lightbox-prev").addEventListener("click", () => {
    lightboxIdx = (lightboxIdx - 1 + visibleGallery.length) % visibleGallery.length;
    updateLightbox();
  });
  document.getElementById("lightbox-next").addEventListener("click", () => {
    lightboxIdx = (lightboxIdx + 1) % visibleGallery.length;
    updateLightbox();
  });
  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  document.querySelectorAll("#gallery-filters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      galleryFilter = btn.dataset.cat;
      document.querySelectorAll("#gallery-filters .filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderGallery();
    });
  });
  renderGallery();

  // Keyboard navigation for modals
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDeptModal();
      closeDocModal();
      closeLightbox();
      setDrawer(false);
    } else if (lightboxModal.classList.contains("open")) {
      if (e.key === "ArrowLeft") {
        lightboxIdx = (lightboxIdx - 1 + visibleGallery.length) % visibleGallery.length;
        updateLightbox();
      } else if (e.key === "ArrowRight") {
        lightboxIdx = (lightboxIdx + 1) % visibleGallery.length;
        updateLightbox();
      }
    }
  });

  // ---------- Subtle Scroll Reveal ----------
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
})();
