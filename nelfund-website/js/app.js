/* ==========================================================================
   NELFUND Interactive Application Logic
   Features:
   - Theme Toggle & Font Size Accessibility (persisted)
   - Live Disbursement Ticker + Dismiss
   - Interactive Disbursement Dashboard (Zones, Institution Types, Trend SVG)
   - Real-time Loan & PAYE Repayment Calculator with Donut SVG
   - 4-Step Eligibility Checker Quiz + Confetti
   - 5-Step Demo Application Wizard (LocalStorage + Drag-and-Drop Upload)
   - Live Status Tracker (generated + sample IDs + Receipt Modal)
   - Searchable Participating Institutions Directory
   - Student Success Stories Carousel
   - Filterable News & Policy Circulars + Reader Modal
   - Searchable Categorized FAQ Accordion
   - Global Quick Search (Ctrl+K)
   - Interactive Repayment Track Toggle (Employed PAYE vs Self-Employed)
   - Support Ticket & Newsletter Forms
   - Floating "Nelfy" Interactive Help Assistant Chatbot
   ========================================================================== */

(function () {
  const DATA = window.NELFUND_DATA;
  const STORAGE_APPS = "nelfund_demo_apps_v1";
  const STORAGE_THEME = "nelfund_theme_v1";
  const STORAGE_FONT = "nelfund_font_scale_v1";

  const fmtNGN = (n) => "₦" + Math.round(n).toLocaleString("en-NG");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function loadSavedApps() {
    try {
      return { ...DATA.sampleTracking, ...JSON.parse(localStorage.getItem(STORAGE_APPS) || "{}") };
    } catch {
      return { ...DATA.sampleTracking };
    }
  }

  function saveApp(app) {
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_APPS) || "{}");
      existing[app.id] = app;
      localStorage.setItem(STORAGE_APPS, JSON.stringify(existing));
    } catch {
      // ignore storage errors
    }
  }

  /* ---------- 1. Theme & Accessibility ---------- */
  function initThemeAndA11y() {
    const html = document.documentElement;
    const savedTheme = localStorage.getItem(STORAGE_THEME) || "light";
    html.setAttribute("data-theme", savedTheme);

    const themeBtn = document.getElementById("themeToggleBtn");
    const themeIconSun = document.getElementById("iconSun");
    const themeIconMoon = document.getElementById("iconMoon");

    function syncThemeIcons() {
      const dark = html.getAttribute("data-theme") === "dark";
      if (themeIconSun) themeIconSun.style.display = dark ? "block" : "none";
      if (themeIconMoon) themeIconMoon.style.display = dark ? "none" : "block";
    }
    syncThemeIcons();

    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
        html.setAttribute("data-theme", next);
        localStorage.setItem(STORAGE_THEME, next);
        syncThemeIcons();
        window.showToast(`Switched to ${next === "dark" ? "Dark" : "Light"} mode`);
      });
    }

    const savedScale = localStorage.getItem(STORAGE_FONT) || "1";
    html.style.setProperty("--font-scale", savedScale);
    document.querySelectorAll("[data-font-scale]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.fontScale === savedScale);
      btn.addEventListener("click", () => {
        const s = btn.dataset.fontScale;
        html.style.setProperty("--font-scale", s);
        localStorage.setItem(STORAGE_FONT, s);
        document.querySelectorAll("[data-font-scale]").forEach((b) => b.classList.toggle("is-active", b === btn));
        window.showToast(`Text size set to ${Math.round(parseFloat(s) * 100)}%`);
      });
    });
  }

  /* ---------- 2. Ticker Bar ---------- */
  function initTicker() {
    const track = document.getElementById("tickerTrack");
    const bar = document.getElementById("tickerBar");
    const closeBtn = document.getElementById("tickerCloseBtn");
    if (track) {
      const doubled = [...DATA.tickerItems, ...DATA.tickerItems];
      track.innerHTML = doubled
        .map(
          (item) => `
          <span class="ticker-item">
            <strong>${item.inst}</strong>
            <span class="ticker-amount">${item.amount}</span>
            <span>${item.type}</span>
            <span class="ticker-sep">•</span>
          </span>`
        )
        .join("");
    }
    if (closeBtn && bar) {
      closeBtn.addEventListener("click", () => bar.classList.add("is-hidden"));
    }
  }

  /* ---------- 3. Mobile Drawer ---------- */
  function initMobileDrawer() {
    const openBtn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileDrawer");
    const closeBtn = document.getElementById("drawerCloseBtn");
    const backdrop = document.getElementById("drawerBackdrop");

    const close = () => drawer && drawer.classList.remove("is-open");
    if (openBtn && drawer) openBtn.addEventListener("click", () => drawer.classList.add("is-open"));
    if (closeBtn) closeBtn.addEventListener("click", close);
    if (backdrop) backdrop.addEventListener("click", close);
    document.querySelectorAll(".drawer-link").forEach((l) => l.addEventListener("click", close));
  }

  /* ---------- 4. Disbursement Dashboard ---------- */
  function initDashboard() {
    const tabs = document.querySelectorAll("[data-dash-tab]");
    const viewZones = document.getElementById("dashViewZones");
    const viewTypes = document.getElementById("dashViewTypes");
    const viewTrend = document.getElementById("dashViewTrend");
    const zoneGrid = document.getElementById("zoneMapGrid");
    const detailPanel = document.getElementById("zoneDetailPanel");
    const typesBars = document.getElementById("typesBarChart");
    const trendWrap = document.getElementById("trendSvgWrap");

    let selectedZoneId = "NW";

    function renderZoneDetail(id) {
      const z = DATA.zones.find((item) => item.id === id) || DATA.zones[0];
      if (!detailPanel) return;
      const pctTuition = Math.round((z.tuitionB / z.disbursedB) * 100);
      detailPanel.innerHTML = `
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span class="eyebrow" style="margin:0;">${z.name} Zone (${z.id})</span>
            <span style="font-family:var(--font-mono);font-size:0.8rem;font-weight:700;color:var(--emerald-600);">${z.growth} YoY</span>
          </div>
          <h3 style="font-family:var(--font-display);font-size:1.55rem;font-weight:800;margin-bottom:4px;">₦${z.disbursedB.toFixed(2)}B Disbursed</h3>
          <p style="font-size:0.82rem;color:var(--text-muted);">${z.states}</p>
        </div>

        <div class="detail-stat-pair">
          <div class="mini-kpi">
            <div class="mini-kpi-label">Tuition Paid</div>
            <div class="mini-kpi-val">₦${z.tuitionB.toFixed(1)}B</div>
          </div>
          <div class="mini-kpi">
            <div class="mini-kpi-label">Upkeep Paid</div>
            <div class="mini-kpi-val">₦${z.upkeepB.toFixed(1)}B</div>
          </div>
          <div class="mini-kpi">
            <div class="mini-kpi-label">Beneficiaries</div>
            <div class="mini-kpi-val">${z.beneficiaries.toLocaleString("en-NG")}</div>
          </div>
          <div class="mini-kpi">
            <div class="mini-kpi-label">Institutions</div>
            <div class="mini-kpi-val">${z.institutions}</div>
          </div>
        </div>

        <div>
          <div class="bar-row-head">
            <span>Tuition vs Upkeep Mix</span>
            <span>${pctTuition}% Tuition / ${100 - pctTuition}% Upkeep</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width:${pctTuition}%"></div>
          </div>
        </div>

        <div>
          <div style="font-size:0.78rem;font-weight:700;color:var(--text-secondary);margin-bottom:8px;">Leading Participating Institutions</div>
          <div class="school-chip-list">
            ${z.topSchools.map((s) => `<span class="school-chip">${s}</span>`).join("")}
          </div>
        </div>
      `;
    }

    function renderZoneGrid() {
      if (!zoneGrid) return;
      zoneGrid.innerHTML = DATA.zones
        .map(
          (z) => `
          <button type="button" class="zone-tile ${z.id === selectedZoneId ? "is-selected" : ""}" data-zone-id="${z.id}">
            <div class="zone-top">
              <span class="zone-code">${z.id}</span>
              <span class="zone-growth">${z.growth}</span>
            </div>
            <div class="zone-name">${z.name}</div>
            <div class="zone-amount">₦${z.disbursedB.toFixed(1)}B</div>
            <div class="zone-meta">${(z.beneficiaries / 1000).toFixed(1)}k students • ${z.institutions} schools</div>
          </button>`
        )
        .join("");

      zoneGrid.querySelectorAll("[data-zone-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedZoneId = btn.dataset.zoneId;
          renderZoneGrid();
          renderZoneDetail(selectedZoneId);
        });
      });
    }

    function renderTypesChart() {
      if (!typesBars) return;
      typesBars.innerHTML = DATA.institutionTypes
        .map(
          (t) => `
          <div>
            <div class="bar-row-head">
              <span>${t.label} <span style="color:var(--text-muted);font-weight:500;">(${t.count} schools)</span></span>
              <span style="font-family:var(--font-mono);">₦${t.amountB.toFixed(2)}B (${t.share}%)</span>
            </div>
            <div class="bar-track" style="height:14px;">
              <div class="bar-fill" style="width:${t.share}%;background:${t.color};"></div>
            </div>
          </div>`
        )
        .join("");
    }

    function renderTrendChart() {
      if (!trendWrap) return;
      const pts = DATA.monthlyTrend;
      const maxV = 440;
      const w = 680;
      const h = 250;
      const padL = 48;
      const padR = 24;
      const padT = 26;
      const padB = 42;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;

      const coords = pts.map((p, i) => ({
        x: padL + (i / (pts.length - 1)) * plotW,
        y: padT + plotH - (p.value / maxV) * plotH,
        ...p
      }));

      const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
      const areaPath = `${linePath} L${coords[coords.length - 1].x},${padT + plotH} L${coords[0].x},${padT + plotH} Z`;

      trendWrap.innerHTML = `
        <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:auto;display:block;" role="img" aria-label="Cumulative NELFUND disbursement growth chart 2024 to 2026">
          <defs>
            <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#16a34a" stop-opacity="0.38"/>
              <stop offset="100%" stop-color="#16a34a" stop-opacity="0.02"/>
            </linearGradient>
          </defs>
          ${[0, 100, 200, 300, 400]
            .map((v) => {
              const gy = padT + plotH - (v / maxV) * plotH;
              return `
                <line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" stroke="currentColor" stroke-opacity="0.1" stroke-dasharray="4 4"/>
                <text x="${padL - 8}" y="${gy + 4}" text-anchor="end" fill="currentColor" fill-opacity="0.55" font-size="11" font-family="JetBrains Mono, monospace">${v}B</text>`;
            })
            .join("")}
          <path d="${areaPath}" fill="url(#trendGrad)"/>
          <path d="${linePath}" fill="none" stroke="#16a34a" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
          ${coords
            .map(
              (c) => `
              <g>
                <circle cx="${c.x}" cy="${c.y}" r="5.5" fill="#fff" stroke="#006632" stroke-width="2.8"/>
                <text x="${c.x}" y="${c.y - 12}" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">₦${c.value}B</text>
                <text x="${c.x}" y="${h - 14}" text-anchor="middle" fill="currentColor" fill-opacity="0.65" font-size="10.5">${c.period}</text>
              </g>`
            )
            .join("")}
        </svg>`;
    }

    renderZoneGrid();
    renderZoneDetail(selectedZoneId);
    renderTypesChart();
    renderTrendChart();

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.dashTab;
        tabs.forEach((t) => t.classList.toggle("is-active", t === tab));
        if (viewZones) viewZones.style.display = key === "zones" ? "grid" : "none";
        if (viewTypes) viewTypes.style.display = key === "types" ? "block" : "none";
        if (viewTrend) viewTrend.style.display = key === "trend" ? "block" : "none";
      });
    });
  }

  /* ---------- 5. Interactive Loan & Repayment Calculator ---------- */
  function initCalculator() {
    const tuitionInput = document.getElementById("calcTuition");
    const yearsInput = document.getElementById("calcYears");
    const monthsInput = document.getElementById("calcMonths");
    const salaryInput = document.getElementById("calcSalary");
    const upkeepToggle = document.getElementById("calcUpkeepToggle");
    const prefillBtn = document.getElementById("calcPrefillBtn");
    const printBtn = document.getElementById("calcPrintBtn");

    if (!tuitionInput) return;
    let includeUpkeep = true;

    function update() {
      const annualTuition = parseInt(tuitionInput.value, 10);
      const years = parseInt(yearsInput.value, 10);
      const monthsPerSession = parseInt(monthsInput.value, 10);
      const salary = parseInt(salaryInput.value, 10);

      const totalTuition = annualTuition * years;
      const totalUpkeep = includeUpkeep ? 20000 * monthsPerSession * years : 0;
      const grandTotal = totalTuition + totalUpkeep;
      const monthlyPAYE = Math.round(salary * 0.1);
      const repayMonths = monthlyPAYE > 0 ? Math.ceil(grandTotal / monthlyPAYE) : 0;
      const repayYears = (repayMonths / 12).toFixed(1);
      const debtFreeYear = new Date().getFullYear() + years + 1 + 2 + Math.ceil(repayMonths / 12);

      document.getElementById("calcTuitionVal").textContent = fmtNGN(annualTuition);
      document.getElementById("calcYearsVal").textContent = `${years} ${years === 1 ? "Year" : "Years"}`;
      document.getElementById("calcMonthsVal").textContent = `${monthsPerSession} Months/yr`;
      document.getElementById("calcSalaryVal").textContent = `${fmtNGN(salary)}/mo`;

      document.getElementById("outTotalTuition").textContent = fmtNGN(totalTuition);
      document.getElementById("outTotalUpkeep").textContent = fmtNGN(totalUpkeep);
      document.getElementById("outGrandTotal").textContent = fmtNGN(grandTotal);
      document.getElementById("outMonthlyPaye").textContent = `${fmtNGN(monthlyPAYE)}/mo`;
      document.getElementById("outRepayDuration").textContent = `${repayMonths} mo (${repayYears} yrs)`;
      document.getElementById("outDebtFreeYear").textContent = `${debtFreeYear}`;
      document.getElementById("donutCenterNum").textContent = `₦${(grandTotal / 1000000).toFixed(2)}M`;

      const circ = 2 * Math.PI * 66;
      const tuitionShare = grandTotal > 0 ? totalTuition / grandTotal : 1;
      const upkeepShare = 1 - tuitionShare;
      const tuitionArc = document.getElementById("donutTuitionArc");
      const upkeepArc = document.getElementById("donutUpkeepArc");
      if (tuitionArc) {
        tuitionArc.style.strokeDasharray = `${circ * tuitionShare} ${circ}`;
        tuitionArc.style.strokeDashoffset = "0";
      }
      if (upkeepArc) {
        upkeepArc.style.strokeDasharray = `${circ * upkeepShare} ${circ}`;
        upkeepArc.style.strokeDashoffset = `-${circ * tuitionShare}`;
      }
    }

    [tuitionInput, yearsInput, monthsInput, salaryInput].forEach((el) => el.addEventListener("input", update));
    if (upkeepToggle) {
      upkeepToggle.addEventListener("click", () => {
        includeUpkeep = !includeUpkeep;
        upkeepToggle.classList.toggle("is-on", includeUpkeep);
        upkeepToggle.setAttribute("aria-checked", String(includeUpkeep));
        update();
      });
    }
    if (prefillBtn) {
      prefillBtn.addEventListener("click", () => {
        openWizard({
          tuition: parseInt(tuitionInput.value, 10),
          upkeep: includeUpkeep
        });
      });
    }
    if (printBtn) {
      printBtn.addEventListener("click", () => {
        window.showToast("Opening print summary view...");
        setTimeout(() => window.print(), 350);
      });
    }
    update();
  }

  /* ---------- 6. Eligibility Checker Quiz ---------- */
  function initEligibilityQuiz() {
    const body = document.getElementById("quizBody");
    const prog = document.getElementById("quizProgressFill");
    if (!body) return;

    const questions = [
      {
        q: "1. Are you a citizen of Nigeria?",
        opts: [
          { label: "Yes, I am a Nigerian citizen", ok: true },
          { label: "No, non-Nigerian citizen", ok: false, tip: "NELFUND loans are reserved for Nigerian citizens under the Student Loans Act, 2024." }
        ]
      },
      {
        q: "2. What type of institution are you admitted into?",
        opts: [
          { label: "Public University (Federal or State)", ok: true },
          { label: "Public Polytechnic / College of Education", ok: true },
          { label: "Accredited Vocational / TVET Center", ok: true },
          { label: "Private University / Institution", ok: false, tip: "Currently, only public tertiary institutions and accredited vocational centers qualify." }
        ]
      },
      {
        q: "3. Is your application for a current, active academic session?",
        opts: [
          { label: "Yes — full-time, active 2026/2027 session", ok: true },
          { label: "No — past/completed session or part-time", ok: false, tip: "Applications must be tied to a current active full-time session; past sessions are excluded." }
        ]
      },
      {
        q: "4. Do you have your NIN, BVN, and JAMB admission details ready?",
        opts: [
          { label: "Yes, all three are active and match my name", ok: true },
          { label: "Still obtaining one or more", ok: false, tip: "You can verify eligibility now, then get your NIN, BVN & JAMB details ready before applying on nelf.gov.ng." }
        ]
      }
    ];

    let step = 0;
    let passed = true;
    let failReason = "";

    function render() {
      if (prog) prog.style.width = `${Math.min((step / questions.length) * 100, 100)}%`;

      if (step >= questions.length) {
        if (passed) {
          window.launchConfetti();
          body.innerHTML = `
            <div class="bounce-in-anim" style="text-align:center;padding:12px 0;">
              <div style="width:58px;height:58px;border-radius:50%;background:var(--emerald-100);color:var(--emerald-700);display:grid;place-items:center;margin:0 auto 14px;font-size:1.5rem;font-weight:800;">✓</div>
              <h4 style="font-family:var(--font-display);font-size:1.28rem;font-weight:800;margin-bottom:8px;">You Appear Eligible to Apply!</h4>
              <p style="font-size:0.88rem;color:var(--text-secondary);margin-bottom:18px;">Based on your answers, you qualify for 0% interest tuition coverage plus optional ₦20,000/month upkeep.</p>
              <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
                <button class="btn btn-primary btn-sm" id="quizLaunchWizardBtn">Try Demo Application</button>
                <button class="btn btn-outline btn-sm" id="quizRestartBtn">Restart Check</button>
              </div>
            </div>`;
          const launchBtn = document.getElementById("quizLaunchWizardBtn");
          if (launchBtn) launchBtn.addEventListener("click", () => openWizard());
        } else {
          body.innerHTML = `
            <div class="bounce-in-anim" style="text-align:center;padding:12px 0;">
              <div style="width:58px;height:58px;border-radius:50%;background:var(--gold-100);color:var(--gold-700);display:grid;place-items:center;margin:0 auto 14px;font-size:1.5rem;font-weight:800;">!</div>
              <h4 style="font-family:var(--font-display);font-size:1.2rem;font-weight:800;margin-bottom:8px;">Not Eligible Yet</h4>
              <p style="font-size:0.88rem;color:var(--text-secondary);margin-bottom:18px;">${failReason}</p>
              <button class="btn btn-outline btn-sm" id="quizRestartBtn">Check Again</button>
            </div>`;
        }
        const r = document.getElementById("quizRestartBtn");
        if (r) r.addEventListener("click", () => { step = 0; passed = true; failReason = ""; render(); });
        return;
      }

      const item = questions[step];
      body.innerHTML = `
        <div>
          <div style="font-size:0.75rem;font-weight:700;color:var(--emerald-600);margin-bottom:6px;">Step ${step + 1} of ${questions.length}</div>
          <h4 style="font-family:var(--font-display);font-size:1.05rem;font-weight:700;margin-bottom:14px;">${item.q}</h4>
          ${item.opts
            .map(
              (o, i) => `
              <button type="button" class="quiz-option" data-opt="${i}">
                <span>${o.label}</span>
                <span>→</span>
              </button>`
            )
            .join("")}
        </div>`;

      body.querySelectorAll("[data-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const chosen = item.opts[parseInt(btn.dataset.opt, 10)];
          if (!chosen.ok && passed) {
            passed = false;
            failReason = chosen.tip;
          }
          step++;
          render();
        });
      });
    }
    render();
  }

  /* ---------- 7. Live Application Status Tracker ---------- */
  function renderTrackingResult(idRaw) {
    const out = document.getElementById("trackerResult");
    const input = document.getElementById("trackerInput");
    if (!out) return;
    const id = (idRaw || "").trim().toUpperCase();
    const db = loadSavedApps();
    const rec = db[id];

    if (!rec) {
      if (input) {
        input.classList.remove("input-shake");
        void input.offsetWidth;
        input.classList.add("input-shake");
      }
      out.innerHTML = `<div style="padding:14px;border-radius:12px;background:rgba(239,68,68,0.09);border:1px solid rgba(239,68,68,0.28);font-size:0.86rem;color:#b91c1c;">No demo record found for <strong>${esc(id) || "(empty)"}</strong>. Try clicking one of the sample IDs above or submit the Demo Application Wizard.</div>`;
      return;
    }

    const stages = [
      "Application Submitted Online",
      "NIN / BVN / JAMB Identity Verified",
      "Institution Registry Confirmation",
      "Loan Approved & Upkeep Scheduled",
      "Direct Disbursement Complete"
    ];

    out.innerHTML = `
      <div class="bounce-in-anim" style="padding:16px;border-radius:14px;background:var(--bg-subtle);border:1px solid var(--surface-border);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <div>
            <div style="font-family:var(--font-mono);font-size:0.82rem;font-weight:700;color:var(--emerald-700);">${rec.id}</div>
            <div style="font-weight:700;font-size:0.96rem;">${rec.student}</div>
            <div style="font-size:0.78rem;color:var(--text-muted);">${rec.institution} • ${rec.session}</div>
          </div>
          <span style="padding:4px 10px;border-radius:999px;background:var(--emerald-100);color:var(--emerald-800);font-size:0.72rem;font-weight:700;">${rec.statusText}</span>
        </div>
        <div style="display:flex;gap:14px;font-size:0.78rem;color:var(--text-secondary);margin-bottom:10px;flex-wrap:wrap;">
          <span>Tuition: <strong>${fmtNGN(rec.tuition)}</strong></span>
          <span>Upkeep: <strong>${rec.upkeep ? "₦20,000/mo" : "Not selected"}</strong></span>
          <span>Batch: <strong style="font-family:var(--font-mono);">${rec.batch}</strong></span>
        </div>
        <div class="track-steps">
          ${stages
            .map(
              (s, i) => `
              <div class="track-step-item ${i < rec.step ? "is-done" : ""}">
                <span class="track-dot">${i < rec.step ? "✓" : i + 1}</span>
                <span>${s}</span>
              </div>`
            )
            .join("")}
        </div>
      </div>`;
  }

  function initTracker() {
    const form = document.getElementById("trackerForm");
    const input = document.getElementById("trackerInput");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        renderTrackingResult(input.value);
      });
    }
    document.querySelectorAll("[data-sample-id]").forEach((chip) => {
      chip.addEventListener("click", () => {
        if (input) input.value = chip.dataset.sampleId;
        renderTrackingResult(chip.dataset.sampleId);
      });
    });
    renderTrackingResult("NELF-2026-104829");
  }

  /* ---------- 8. Participating Institutions Directory ---------- */
  function initInstitutions() {
    const grid = document.getElementById("instGrid");
    const search = document.getElementById("instSearch");
    const typeSelect = document.getElementById("instTypeFilter");
    const countEl = document.getElementById("instResultCount");
    const zoneChips = document.querySelectorAll("[data-zone-filter]");
    if (!grid) return;

    let zoneFilter = "ALL";

    function render() {
      const q = (search ? search.value : "").trim().toLowerCase();
      const type = typeSelect ? typeSelect.value : "ALL";
      const filtered = DATA.institutions.filter((i) => {
        const matchZone = zoneFilter === "ALL" || i.zone === zoneFilter;
        const matchType = type === "ALL" || i.type === type;
        const matchQ = !q || i.name.toLowerCase().includes(q) || i.abbr.toLowerCase().includes(q) || i.state.toLowerCase().includes(q);
        return matchZone && matchType && matchQ;
      });

      if (countEl) countEl.textContent = `Showing ${filtered.length} of ${DATA.institutions.length} featured institutions (325+ onboarded nationwide)`;

      if (!filtered.length) {
        grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:36px;color:var(--text-muted);">No matching institutions found. Try clearing filters.</div>`;
        return;
      }

      grid.innerHTML = filtered
        .map(
          (i) => `
          <div class="inst-card spotlight-card">
            <div class="inst-top">
              <span class="inst-abbr">${i.abbr}</span>
              <span class="inst-badge-ok">● ${i.status}</span>
            </div>
            <div class="inst-name">${i.name}</div>
            <div class="inst-meta">${i.type} • ${i.state} (${i.zone})</div>
            <div class="inst-bottom">
              <span style="color:var(--text-muted);">Avg Fee: <strong style="color:var(--text-primary);font-family:var(--font-mono);">${fmtNGN(i.avgFee)}</strong></span>
              <button type="button" class="btn btn-outline btn-sm" style="padding:5px 10px;font-size:0.74rem;" data-apply-inst="${i.name}" data-apply-fee="${i.avgFee}">Select</button>
            </div>
          </div>`
        )
        .join("");

      grid.querySelectorAll("[data-apply-inst]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openWizard({
            institution: btn.dataset.applyInst,
            tuition: parseInt(btn.dataset.applyFee, 10)
          });
        });
      });
    }

    if (search) search.addEventListener("input", render);
    if (typeSelect) typeSelect.addEventListener("change", render);
    zoneChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        zoneFilter = chip.dataset.zoneFilter;
        zoneChips.forEach((c) => c.classList.toggle("is-active", c === chip));
        render();
      });
    });
    render();
  }

  /* ---------- 9. Repayment Track Toggle ---------- */
  function initRepaymentToggle() {
    const btns = document.querySelectorAll("[data-repay-track]");
    const detail = document.getElementById("repayTrackDetail");
    if (!detail) return;
    const copy = {
      employed:
        "<strong>Employed (PAYE) Track:</strong> Upon securing employment after the 2-year post-NYSC grace period, update your employer details on the portal. Your employer remits <strong>10% of your monthly salary at source</strong> directly to NELFUND until the 0% interest principal is fully settled.",
      self:
        "<strong>Self-Employed Track:</strong> If you start a business or freelance after the grace period, declare your business registration and banking details to NELFUND within <strong>60 days</strong> of commencing operations, then remit structured monthly repayments."
    };
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        btns.forEach((b) => b.classList.toggle("is-active", b === btn));
        detail.innerHTML = copy[btn.dataset.repayTrack];
      });
    });
  }

  /* ---------- 10. Student Stories Carousel ---------- */
  function initCarousel() {
    const slot = document.getElementById("storyCardSlot");
    const dotsWrap = document.getElementById("carouselDots");
    const prevBtn = document.getElementById("storyPrevBtn");
    const nextBtn = document.getElementById("storyNextBtn");
    if (!slot) return;
    let idx = 0;
    let timer;

    function render() {
      const s = DATA.stories[idx];
      slot.innerHTML = `
        <article class="story-card bounce-in-anim">
          <div class="story-media img-zoom-wrap">
            <img src="${s.image}" alt="${s.name} — ${s.role}" loading="lazy">
          </div>
          <div class="story-body">
            <span class="eyebrow" style="align-self:flex-start;margin:0;">${s.tag}</span>
            <p class="story-quote">“${s.quote}”</p>
            <div>
              <div style="font-weight:800;font-size:1.05rem;">${s.name}</div>
              <div style="font-size:0.86rem;color:var(--text-muted);">${s.role}</div>
              <div style="font-family:var(--font-mono);font-size:0.78rem;color:var(--emerald-600);font-weight:700;margin-top:6px;">${s.amount}</div>
            </div>
          </div>
        </article>`;
      if (dotsWrap) {
        dotsWrap.innerHTML = DATA.stories
          .map((_, i) => `<button type="button" class="carousel-dot ${i === idx ? "is-active" : ""}" aria-label="Show story ${i + 1}" data-dot="${i}"></button>`)
          .join("");
        dotsWrap.querySelectorAll("[data-dot]").forEach((d) => {
          d.addEventListener("click", () => { idx = parseInt(d.dataset.dot, 10); render(); resetAuto(); });
        });
      }
    }

    function next() { idx = (idx + 1) % DATA.stories.length; render(); }
    function prev() { idx = (idx - 1 + DATA.stories.length) % DATA.stories.length; render(); }
    function resetAuto() { clearInterval(timer); timer = setInterval(next, 6800); }

    if (prevBtn) prevBtn.addEventListener("click", () => { prev(); resetAuto(); });
    if (nextBtn) nextBtn.addEventListener("click", () => { next(); resetAuto(); });
    slot.addEventListener("mouseenter", () => clearInterval(timer));
    slot.addEventListener("mouseleave", resetAuto);
    render();
    resetAuto();
  }

  /* ---------- 11. News & Reader Modal ---------- */
  function initNews() {
    const grid = document.getElementById("newsGrid");
    const chips = document.querySelectorAll("[data-news-cat]");
    const modal = document.getElementById("newsModal");
    const closeBtn = document.getElementById("newsModalClose");
    const content = document.getElementById("newsModalContent");
    if (!grid) return;

    function render(cat = "All") {
      const items = cat === "All" ? DATA.news : DATA.news.filter((n) => n.category === cat);
      grid.innerHTML = items
        .map(
          (n) => `
          <button type="button" class="news-card spotlight-card hover-lift" data-news-id="${n.id}">
            <div class="news-meta">
              <span class="news-cat ${n.category === "Security Alerts" ? "is-alert" : ""}">${n.category}</span>
              <span>${n.date}</span>
              <span>• ${n.readTime}</span>
            </div>
            <h3 class="news-title">${n.title}</h3>
            <p class="news-excerpt">${n.excerpt}</p>
            <span style="font-size:0.84rem;font-weight:700;color:var(--emerald-700);">Read circular →</span>
          </button>`
        )
        .join("");

      grid.querySelectorAll("[data-news-id]").forEach((card) => {
        card.addEventListener("click", () => {
          const item = DATA.news.find((x) => x.id === parseInt(card.dataset.newsId, 10));
          if (!item || !modal || !content) return;
          content.innerHTML = `
            <div class="news-meta" style="margin-bottom:12px;">
              <span class="news-cat ${item.category === "Security Alerts" ? "is-alert" : ""}">${item.category}</span>
              <span>${item.date}</span>
              <span>• ${item.readTime}</span>
            </div>
            <h3 style="font-family:var(--font-display);font-size:1.45rem;font-weight:800;line-height:1.25;margin-bottom:16px;">${item.title}</h3>
            <div style="font-size:0.94rem;color:var(--text-secondary);line-height:1.75;white-space:pre-line;">${item.body}</div>`;
          modal.classList.add("is-open");
        });
      });
    }

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.toggle("is-active", c === chip));
        render(chip.dataset.newsCat);
      });
    });

    if (closeBtn && modal) closeBtn.addEventListener("click", () => modal.classList.remove("is-open"));
    if (modal) modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("is-open"); });
    render("All");
  }

  /* ---------- 12. FAQ Search & Accordion ---------- */
  function initFAQ() {
    const list = document.getElementById("faqList");
    const search = document.getElementById("faqSearch");
    const chips = document.querySelectorAll("[data-faq-cat]");
    if (!list) return;
    let activeCat = "All";

    function render() {
      const q = (search ? search.value : "").trim().toLowerCase();
      const items = DATA.faqs.filter((f) => {
        const mc = activeCat === "All" || f.cat === activeCat;
        const mq = !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q);
        return mc && mq;
      });
      if (!items.length) {
        list.innerHTML = `<div style="text-align:center;padding:28px;color:var(--text-muted);">No matching FAQ entries found.</div>`;
        return;
      }
      list.innerHTML = items
        .map(
          (f, i) => `
          <div class="faq-item ${i === 0 ? "is-open" : ""}">
            <button type="button" class="faq-trigger" aria-expanded="${i === 0}">
              <span>${f.q}</span>
              <span class="faq-icon">+</span>
            </button>
            <div class="faq-answer-wrap" style="${i === 0 ? "max-height:260px;" : ""}">
              <div class="faq-answer">${f.a}</div>
            </div>
          </div>`
        )
        .join("");

      list.querySelectorAll(".faq-trigger").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = btn.parentElement;
          const wrap = item.querySelector(".faq-answer-wrap");
          const isOpen = item.classList.contains("is-open");
          list.querySelectorAll(".faq-item").forEach((other) => {
            other.classList.remove("is-open");
            other.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
            other.querySelector(".faq-answer-wrap").style.maxHeight = "0px";
          });
          if (!isOpen) {
            item.classList.add("is-open");
            btn.setAttribute("aria-expanded", "true");
            wrap.style.maxHeight = `${wrap.scrollHeight + 20}px`;
          }
        });
      });
    }

    if (search) search.addEventListener("input", render);
    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        activeCat = chip.dataset.faqCat;
        chips.forEach((c) => c.classList.toggle("is-active", c === chip));
        render();
      });
    });
    render();
  }

  /* ---------- 13. 5-Step Demo Application Wizard ---------- */
  let wizardState = {
    step: 1,
    fullName: "",
    nin: "",
    bvn: "",
    jamb: "",
    institution: "University of Lagos (UNILAG)",
    matric: "",
    session: "2026/2027",
    tuition: 120000,
    upkeep: true,
    bank: "First Bank of Nigeria",
    accountNo: "",
    uploadedFile: ""
  };

  function openWizard(prefill = {}) {
    wizardState = { ...wizardState, ...prefill, step: 1 };
    const modal = document.getElementById("wizardModal");
    if (!modal) return;
    modal.classList.add("is-open");
    renderWizard();
  }
  window.openNELFUNDWizard = openWizard;

  function renderWizard() {
    const body = document.getElementById("wizardBody");
    if (!body) return;
    const labels = ["Identity", "Institution", "Loan Plan", "Documents", "Review"];

    const stepperHTML = `
      <div class="wizard-steps">
        ${labels
          .map(
            (l, i) => `
            <div class="wiz-step ${i + 1 === wizardState.step ? "is-active" : i + 1 < wizardState.step ? "is-done" : ""}">
              <div class="wiz-bar"></div>
              <span>${i + 1}. ${l}</span>
            </div>`
          )
          .join("")}
      </div>`;

    let inner = "";
    if (wizardState.step === 1) {
      inner = `
        <div class="form-grid">
          <div class="form-field">
            <label for="wizName">Full Name (as on NIN)</label>
            <input id="wizName" class="input-field" value="${wizardState.fullName}" placeholder="e.g. Ibrahim Adeyemi">
          </div>
          <div class="form-field">
            <label for="wizJamb">JAMB Reg. Number</label>
            <input id="wizJamb" class="input-field" value="${wizardState.jamb}" placeholder="e.g. 202440192837AB">
          </div>
          <div class="form-field">
            <label for="wizNin">NIN (11 digits — demo)</label>
            <input id="wizNin" class="input-field" maxlength="11" value="${wizardState.nin}" placeholder="12345678901">
          </div>
          <div class="form-field">
            <label for="wizBvn">BVN (11 digits — demo)</label>
            <input id="wizBvn" class="input-field" maxlength="11" value="${wizardState.bvn}" placeholder="22334455667">
          </div>
        </div>
        <p style="font-size:0.76rem;color:var(--text-muted);margin-bottom:16px;">Interactive Demo Notice: Do not enter real sensitive NIN/BVN data here. Real applications must be completed at <strong>nelf.gov.ng</strong>.</p>
        <div style="display:flex;justify-content:flex-end;">
          <button type="button" class="btn btn-primary" id="wizNext">Continue to Institution →</button>
        </div>`;
    } else if (wizardState.step === 2) {
      inner = `
        <div class="form-field">
          <label for="wizInst">Select Public Tertiary Institution</label>
          <select id="wizInst" class="input-field">
            ${DATA.institutions.map((i) => `<option value="${i.name}" ${wizardState.institution === i.name ? "selected" : ""}>${i.name} (${i.state})</option>`).join("")}
          </select>
        </div>
        <div class="form-grid">
          <div class="form-field">
            <label for="wizMatric">Matriculation Number</label>
            <input id="wizMatric" class="input-field" value="${wizardState.matric}" placeholder="e.g. U21/ENG/0442">
          </div>
          <div class="form-field">
            <label for="wizSession">Active Academic Session</label>
            <select id="wizSession" class="input-field">
              <option value="2026/2027" ${wizardState.session === "2026/2027" ? "selected" : ""}>2026/2027 Academic Session</option>
              <option value="2025/2026" ${wizardState.session === "2025/2026" ? "selected" : ""}>2025/2026 Active Carryover</option>
            </select>
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:10px;">
          <button type="button" class="btn btn-outline" id="wizPrev">← Back</button>
          <button type="button" class="btn btn-primary" id="wizNext">Continue to Loan Plan →</button>
        </div>`;
    } else if (wizardState.step === 3) {
      inner = `
        <div class="form-field">
          <label for="wizTuition">Estimated Annual Institutional Fee (₦)</label>
          <input id="wizTuition" type="number" class="input-field" value="${wizardState.tuition}" min="10000" step="5000">
        </div>
        <div class="toggle-row">
          <div>
            <div style="font-weight:700;font-size:0.9rem;">Include Monthly Upkeep Allowance (Optional)</div>
            <div style="font-size:0.78rem;color:var(--text-muted);">₦20,000 paid directly to your personal account during active months</div>
          </div>
          <button type="button" class="switch-btn ${wizardState.upkeep ? "is-on" : ""}" id="wizUpkeepToggle" aria-label="Toggle upkeep"></button>
        </div>
        <div class="form-grid">
          <div class="form-field">
            <label for="wizBank">Preferred Bank (for Upkeep)</label>
            <select id="wizBank" class="input-field">
              ${["First Bank of Nigeria", "GTBank", "Access Bank", "UBA", "Zenith Bank", "OPay / Moniepoint MFB"].map((b) => `<option ${wizardState.bank === b ? "selected" : ""}>${b}</option>`).join("")}
            </select>
          </div>
          <div class="form-field">
            <label for="wizAcct">Account Number (Demo)</label>
            <input id="wizAcct" class="input-field" maxlength="10" value="${wizardState.accountNo}" placeholder="0123456789">
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:10px;">
          <button type="button" class="btn btn-outline" id="wizPrev">← Back</button>
          <button type="button" class="btn btn-primary" id="wizNext">Continue to Documents →</button>
        </div>`;
    } else if (wizardState.step === 4) {
      inner = `
        <div class="upload-zone" id="wizUploadZone">
          <div style="font-size:1.8rem;margin-bottom:6px;">📄</div>
          <div style="font-weight:700;margin-bottom:4px;">${wizardState.uploadedFile ? `Attached: ${wizardState.uploadedFile}` : "Click to attach demo Admission Letter / Fee Invoice"}</div>
          <div style="font-size:0.78rem;color:var(--text-muted);">PDF, JPG, or PNG (simulated local check — nothing leaves your device)</div>
          <input type="file" id="wizFileInput" hidden>
        </div>
        <div id="wizUploadProgWrap" style="margin-top:12px;display:none;">
          <div class="bar-track"><div class="bar-fill" id="wizUploadBar" style="width:0%"></div></div>
          <div style="font-size:0.75rem;color:var(--emerald-600);margin-top:5px;" id="wizUploadStatus">Verifying document...</div>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:20px;">
          <button type="button" class="btn btn-outline" id="wizPrev">← Back</button>
          <button type="button" class="btn btn-primary" id="wizNext">Review Application →</button>
        </div>`;
    } else if (wizardState.step === 5) {
      inner = `
        <div style="padding:18px;border-radius:16px;background:var(--bg-subtle);border:1px solid var(--surface-border);margin-bottom:16px;font-size:0.88rem;line-height:1.75;">
          <div><strong>Applicant:</strong> ${wizardState.fullName || "Demo Student"}</div>
          <div><strong>Institution:</strong> ${wizardState.institution} (${wizardState.session})</div>
          <div><strong>Tuition Coverage:</strong> ${fmtNGN(wizardState.tuition)} (0% Interest)</div>
          <div><strong>Monthly Upkeep:</strong> ${wizardState.upkeep ? "Yes — ₦20,000/mo" : "No (Tuition only)"}</div>
          <div><strong>Disbursement Bank:</strong> ${wizardState.bank}</div>
        </div>
        <label style="display:flex;gap:10px;align-items:flex-start;font-size:0.8rem;color:var(--text-secondary);margin-bottom:18px;">
          <input type="checkbox" id="wizAgree" checked style="margin-top:4px;accent-color:var(--emerald-600);">
          <span>I understand this is an interactive demo simulation and that official applications are submitted free of charge at <strong>nelf.gov.ng</strong>.</span>
        </label>
        <div style="display:flex;justify-content:space-between;">
          <button type="button" class="btn btn-outline" id="wizPrev">← Back</button>
          <button type="button" class="btn btn-gold" id="wizSubmit">Submit Demo Application ✓</button>
        </div>`;
    } else {
      inner = `
        <div class="bounce-in-anim" style="text-align:center;padding:18px 8px;">
          <div style="width:66px;height:66px;border-radius:50%;background:var(--emerald-100);color:var(--emerald-700);display:grid;place-items:center;margin:0 auto 14px;font-size:1.9rem;font-weight:800;">✓</div>
          <h4 style="font-family:var(--font-display);font-size:1.45rem;font-weight:800;margin-bottom:6px;">Demo Application Submitted!</h4>
          <p style="font-size:0.88rem;color:var(--text-secondary);margin-bottom:16px;">Your simulated tracking ID has been saved locally so you can inspect it in the Live Status Tracker.</p>
          <div style="display:inline-flex;align-items:center;gap:10px;padding:10px 18px;border-radius:12px;background:var(--bg-subtle);border:1.5px solid var(--emerald-500);font-family:var(--font-mono);font-size:1.1rem;font-weight:700;color:var(--emerald-700);margin-bottom:20px;">
            <span>${wizardState.generatedId}</span>
            <button type="button" id="copyIdBtn" class="btn btn-outline btn-sm" style="padding:4px 10px;font-size:0.74rem;">Copy</button>
          </div>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" id="trackNowBtn">Track This ID Now →</button>
            <button type="button" class="btn btn-outline" id="wizDoneClose">Close</button>
          </div>
        </div>`;
    }

    body.innerHTML = (wizardState.step <= 5 ? stepperHTML : "") + inner;

    const prev = document.getElementById("wizPrev");
    const next = document.getElementById("wizNext");
    const upkeepBtn = document.getElementById("wizUpkeepToggle");
    const submitBtn = document.getElementById("wizSubmit");
    const uploadZone = document.getElementById("wizUploadZone");
    const fileInput = document.getElementById("wizFileInput");

    if (upkeepBtn) {
      upkeepBtn.addEventListener("click", () => {
        wizardState.upkeep = !wizardState.upkeep;
        upkeepBtn.classList.toggle("is-on", wizardState.upkeep);
      });
    }

    if (uploadZone && fileInput) {
      uploadZone.addEventListener("click", () => fileInput.click());
      fileInput.addEventListener("change", () => {
        const f = fileInput.files[0];
        if (!f) return;
        const wrap = document.getElementById("wizUploadProgWrap");
        const bar = document.getElementById("wizUploadBar");
        const st = document.getElementById("wizUploadStatus");
        wrap.style.display = "block";
        let pct = 0;
        const t = setInterval(() => {
          pct += 25;
          bar.style.width = `${pct}%`;
          if (pct >= 100) {
            clearInterval(t);
            wizardState.uploadedFile = f.name;
            st.textContent = `✓ Verified locally: ${f.name}`;
            window.showToast(`Attached ${f.name}`);
          }
        }, 120);
      });
    }

    if (prev) prev.addEventListener("click", () => { wizardState.step--; renderWizard(); });

    if (next) {
      next.addEventListener("click", () => {
        if (wizardState.step === 1) {
          wizardState.fullName = (document.getElementById("wizName").value || "").trim() || "Demo Student";
          wizardState.jamb = document.getElementById("wizJamb").value.trim();
          wizardState.nin = document.getElementById("wizNin").value.trim();
          wizardState.bvn = document.getElementById("wizBvn").value.trim();
        } else if (wizardState.step === 2) {
          wizardState.institution = document.getElementById("wizInst").value;
          wizardState.matric = document.getElementById("wizMatric").value.trim();
          wizardState.session = document.getElementById("wizSession").value;
        } else if (wizardState.step === 3) {
          wizardState.tuition = parseInt(document.getElementById("wizTuition").value, 10) || 120000;
          wizardState.bank = document.getElementById("wizBank").value;
          wizardState.accountNo = document.getElementById("wizAcct").value.trim();
        }
        wizardState.step++;
        renderWizard();
      });
    }

    if (submitBtn) {
      submitBtn.addEventListener("click", () => {
        const id = `NELF-2026-${Math.floor(100000 + Math.random() * 899999)}`;
        wizardState.generatedId = id;
        saveApp({
          id,
          student: `${wizardState.fullName} (Demo Record)`,
          institution: wizardState.institution,
          session: wizardState.session,
          tuition: wizardState.tuition,
          upkeep: wizardState.upkeep,
          upkeepMonthly: wizardState.upkeep ? 20000 : 0,
          step: 2,
          statusText: "Submitted — Identity Verified",
          updatedAt: "Just now",
          batch: "DEMO-QUEUE"
        });
        wizardState.step = 6;
        renderWizard();
        document.dispatchEvent(new CustomEvent("nelfund:appcreated", { detail: { id } }));
        window.launchConfetti();
        window.showToast(`Demo application created: ${id}`);
      });
    }

    const copyBtn = document.getElementById("copyIdBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        navigator.clipboard?.writeText(wizardState.generatedId);
        copyBtn.textContent = "Copied ✓";
        window.showToast("Tracking ID copied to clipboard");
      });
    }
    const trackNowBtn = document.getElementById("trackNowBtn");
    if (trackNowBtn) {
      trackNowBtn.addEventListener("click", () => {
        document.getElementById("wizardModal").classList.remove("is-open");
        const input = document.getElementById("trackerInput");
        if (input) input.value = wizardState.generatedId;
        renderTrackingResult(wizardState.generatedId);
        document.getElementById("tools").scrollIntoView({ behavior: "smooth" });
      });
    }
    const doneClose = document.getElementById("wizDoneClose");
    if (doneClose) {
      doneClose.addEventListener("click", () => document.getElementById("wizardModal").classList.remove("is-open"));
    }
  }

  function initWizardModal() {
    const modal = document.getElementById("wizardModal");
    const closeBtn = document.getElementById("wizardCloseBtn");
    document.querySelectorAll("[data-open-wizard]").forEach((btn) => {
      btn.addEventListener("click", () => openWizard());
    });
    if (closeBtn && modal) closeBtn.addEventListener("click", () => modal.classList.remove("is-open"));
    if (modal) modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("is-open"); });
  }

  /* ---------- 14. Global Quick Search (Ctrl+K) ---------- */
  function initGlobalSearch() {
    const modal = document.getElementById("searchModal");
    const trigger = document.getElementById("globalSearchBtn");
    const closeBtn = document.getElementById("searchModalClose");
    const input = document.getElementById("globalSearchInput");
    const results = document.getElementById("globalSearchResults");
    if (!modal || !input || !results) return;

    const index = [
      ...DATA.institutions.map((i) => ({ type: "Institution", title: i.name, desc: `${i.type} • ${i.state}`, target: "#institutions" })),
      ...DATA.faqs.map((f) => ({ type: "FAQ", title: f.q, desc: f.a.slice(0, 90) + "...", target: "#faq" })),
      ...DATA.news.map((n) => ({ type: "News", title: n.title, desc: n.date, target: "#news" })),
      { type: "Tool", title: "Loan & PAYE Repayment Calculator", desc: "Estimate tuition, upkeep & debt-free year", target: "#calculator" },
      { type: "Tool", title: "Eligibility Checker & Live Tracker", desc: "Check qualification or track an application ID", target: "#tools" }
    ];

    function runSearch() {
      const q = input.value.trim().toLowerCase();
      const hits = (!q ? index.slice(0, 6) : index.filter((x) => x.title.toLowerCase().includes(q) || x.desc.toLowerCase().includes(q))).slice(0, 8);
      results.innerHTML = hits.length
        ? hits
            .map(
              (h) => `
              <button type="button" class="search-result-item" data-jump="${h.target}">
                <div style="font-size:0.68rem;font-weight:700;text-transform:uppercase;color:var(--emerald-600);">${h.type}</div>
                <div style="font-weight:700;font-size:0.9rem;">${h.title}</div>
                <div style="font-size:0.78rem;color:var(--text-muted);">${h.desc}</div>
              </button>`
            )
            .join("")
        : `<div style="text-align:center;padding:24px;color:var(--text-muted);">No results for "${esc(input.value)}"</div>`;

      results.querySelectorAll("[data-jump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          modal.classList.remove("is-open");
          document.querySelector(btn.dataset.jump)?.scrollIntoView({ behavior: "smooth" });
        });
      });
    }

    const open = () => { modal.classList.add("is-open"); runSearch(); setTimeout(() => input.focus(), 60); };
    if (trigger) trigger.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", () => modal.classList.remove("is-open"));
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("is-open"); });
    input.addEventListener("input", runSearch);

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      } else if (e.key === "Escape") {
        document.querySelectorAll(".modal-overlay.is-open").forEach((m) => m.classList.remove("is-open"));
      }
    });
  }

  /* ---------- 15. Contact & Newsletter Forms ---------- */
  function initForms() {
    const contactForm = document.getElementById("supportForm");
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const ticket = `SUP-${Math.floor(10000 + Math.random() * 89999)}`;
        contactForm.reset();
        window.showToast(`Demo support ticket logged (${ticket}). Real support: nelf.gov.ng`);
      });
    }

    const newsForm = document.getElementById("newsletterForm");
    if (newsForm) {
      newsForm.addEventListener("submit", (e) => {
        e.preventDefault();
        newsForm.reset();
        window.showToast("Subscribed to NELFUND updates (demo)!");
      });
    }

    document.querySelectorAll("[data-copy-text]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigator.clipboard?.writeText(btn.dataset.copyText);
        window.showToast(`Copied: ${btn.dataset.copyText}`);
      });
    });
  }

  /* ---------- 16. Floating "Nelfy" Interactive Support Chatbot ---------- */
  function initChatbot() {
    const fab = document.getElementById("chatFab");
    const widget = document.getElementById("chatWidget");
    const closeBtn = document.getElementById("chatCloseBtn");
    const msgs = document.getElementById("chatMessages");
    const form = document.getElementById("chatForm");
    const input = document.getElementById("chatInput");
    if (!fab || !widget || !msgs) return;

    function addBubble(text, who = "bot") {
      const b = document.createElement("div");
      b.className = `chat-bubble is-${who} bounce-in-anim`;
      b.innerHTML = text;
      msgs.appendChild(b);
      msgs.scrollTop = msgs.scrollHeight;
    }

    function reply(qRaw) {
      const q = qRaw.toLowerCase();
      let ans = "I can help with <strong>eligibility</strong>, <strong>upkeep allowances</strong>, <strong>repayment terms</strong>, <strong>application steps</strong>, or <strong>fraud alerts</strong>. You can also launch the interactive Loan Calculator or Demo Wizard right from this page!";
      if (q.includes("upkeep") || q.includes("20") || q.includes("stipend")) {
        ans = "The optional monthly upkeep allowance is <strong>₦20,000/month</strong>, paid directly to your personal Nigerian bank account during active academic months. Remember to select both tuition and upkeep together when applying.";
      } else if (q.includes("repay") || q.includes("nysc") || q.includes("paye") || q.includes("interest")) {
        ans = "All NELFUND loans carry <strong>0% interest</strong>. Repayment starts <strong>2 years after completing NYSC</strong> — 10% monthly via PAYE for employed graduates, or structured declarations within 60 days for self-employed beneficiaries.";
      } else if (q.includes("eligib") || q.includes("qualif") || q.includes("private")) {
        ans = "Any Nigerian citizen admitted full-time into a <strong>public tertiary institution</strong> (university, polytechnic, college of education) or accredited vocational center for an active session qualifies. Private universities are not currently eligible.";
      } else if (q.includes("apply") || q.includes("how") || q.includes("nin") || q.includes("bvn")) {
        ans = "To apply officially, visit <strong>nelf.gov.ng</strong> with your <strong>NIN, BVN, JAMB details</strong>, matric number, and bank account. It is 100% free! Want to practice first? Click <em>Apply Now (Demo)</em> in the header.";
      } else if (q.includes("fraud") || q.includes("scam") || q.includes("fee") || q.includes("agent")) {
        ans = "🚨 <strong>Important:</strong> NELFUND charges <strong>zero application fees</strong>. Never pay agents or share your OTP/BVN PIN. Always verify the URL says <code>nelf.gov.ng</code>.";
      } else if (q.includes("track") || q.includes("status")) {
        ans = "Jump to our <strong>Live Application Tracker</strong> in the Tools section and try sample IDs like <code>NELF-2026-104829</code> or any ID you generate in the Demo Wizard!";
      }

      const typing = document.createElement("div");
      typing.className = "chat-bubble is-bot";
      typing.innerHTML = `<span class="typing-dot"></span> <span class="typing-dot"></span> <span class="typing-dot"></span>`;
      msgs.appendChild(typing);
      msgs.scrollTop = msgs.scrollHeight;

      setTimeout(() => {
        typing.remove();
        addBubble(ans, "bot");
      }, 650);
    }

    fab.addEventListener("click", () => {
      widget.classList.toggle("is-open");
      if (widget.classList.contains("is-open") && !msgs.children.length) {
        const greet = (window.NELFUND_I18N && window.NELFUND_I18N.t("bot_greeting")) ||
          "Hi! I'm <strong>Nelfy</strong>, your NELFUND assistant. Ask me anything about 0% interest student loans, upkeep, eligibility, or repayment!";
        addBubble(greet);
      }
    });
    if (closeBtn) closeBtn.addEventListener("click", () => widget.classList.remove("is-open"));

    document.querySelectorAll("[data-chat-prompt]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const text = chip.dataset.chatPrompt;
        addBubble(esc(text), "user");
        reply(text);
      });
    });

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;
        addBubble(esc(text), "user");
        input.value = "";
        reply(text);
      });
    }
  }

  /* ---------- Boot All ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initThemeAndA11y();
    initTicker();
    initMobileDrawer();
    initDashboard();
    initCalculator();
    initEligibilityQuiz();
    initTracker();
    initInstitutions();
    initRepaymentToggle();
    initCarousel();
    initNews();
    initFAQ();
    initWizardModal();
    initGlobalSearch();
    initForms();
    initChatbot();

    if (window.NELFUND_DASHBOARD) {
      window.NELFUND_DASHBOARD.init();
    }
    if (window.NELFUND_I18N) {
      window.NELFUND_I18N.init();
    }
    if (window.NELFUND_ANIMS) {
      window.NELFUND_ANIMS.init();
    }
  });
})();
