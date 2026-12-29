/* ==========================================================================
   NELFUND Interactive Student Dashboard Module
   - Synced with localStorage profile & Demo Wizard applications
   - 6 Live Workspace Tabs: Overview, Ledger, Applications, Repayment,
     Documents Vault, and Profile & Bank Settings
   - Printable Receipt / Statement Preview Modal
   - Updates Hero 3D Loan Pass Card holder name live!
   ========================================================================== */

(function () {
  const STORAGE_PROFILE = "nelfund_student_profile_v1";
  const STORAGE_APPS = "nelfund_demo_apps_v1";
  const STORAGE_DOCS = "nelfund_student_docs_v1";
  const fmtNGN = (n) => "₦" + Math.round(n).toLocaleString("en-NG");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const DEFAULT_PROFILE = {
    fullName: "Amina Bello",
    matric: "U22/ENG/1048",
    institution: "Ahmadu Bello University (ABU)",
    level: "300 Level • Mechatronics Eng.",
    session: "2026/2027",
    email: "amina.bello@abu-demo.edu.ng",
    bank: "First Bank of Nigeria",
    accountNo: "3084921048",
    trackingId: "NELF-2026-104829",
    annualTuition: 78000,
    upkeepActive: true,
    smsAlerts: true,
    emailReceipts: true,
    upkeepReminders: true
  };

  const DEFAULT_DOCS = [
    { id: "d1", name: "JAMB Admission Letter", status: "Verified", date: "Oct 12, 2026", size: "412 KB" },
    { id: "d2", name: "National Identity Slip (NIN)", status: "Verified", date: "Oct 12, 2026", size: "288 KB" },
    { id: "d3", name: "2026/2027 Institutional Fee Invoice", status: "Verified", date: "Nov 02, 2026", size: "630 KB" },
    { id: "d4", name: "BVN & Bank Account Match", status: "Verified", date: "Nov 03, 2026", size: "154 KB" }
  ];

  const DEFAULT_LEDGER = [
    { ref: "TXN-2026-9041", date: "Dec 21, 2026", desc: "Upkeep Allowance — Month 5", cat: "Upkeep", to: "Personal Bank (••1048)", amount: 20000, status: "Credited" },
    { ref: "TXN-2026-8410", date: "Nov 22, 2026", desc: "Upkeep Allowance — Month 4", cat: "Upkeep", to: "Personal Bank (••1048)", amount: 20000, status: "Credited" },
    { ref: "TXN-2026-7734", date: "Nov 08, 2026", desc: "2026/2027 Institutional Tuition", cat: "Tuition", to: "ABU Zaria Registry", amount: 78000, status: "Credited" },
    { ref: "TXN-2026-7012", date: "Oct 24, 2026", desc: "Upkeep Allowance — Month 3", cat: "Upkeep", to: "Personal Bank (••1048)", amount: 20000, status: "Credited" },
    { ref: "TXN-2026-6390", date: "Sep 23, 2026", desc: "Upkeep Allowance — Month 2", cat: "Upkeep", to: "Personal Bank (••1048)", amount: 20000, status: "Credited" },
    { ref: "TXN-2027-0102", date: "Jan 22, 2027", desc: "Upkeep Allowance — Month 6", cat: "Upkeep", to: "Personal Bank (••1048)", amount: 20000, status: "Scheduled" }
  ];

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore
    }
  }

  function getProfile() {
    return { ...DEFAULT_PROFILE, ...loadJSON(STORAGE_PROFILE, {}) };
  }

  function getDocs() {
    return loadJSON(STORAGE_DOCS, DEFAULT_DOCS);
  }

  function getApps() {
    const sample = (window.NELFUND_DATA && window.NELFUND_DATA.sampleTracking) || {};
    const saved = loadJSON(STORAGE_APPS, {});
    return Object.values({ ...sample, ...saved }).reverse();
  }

  function syncHeroCard(profile) {
    const holder = document.querySelector(".card-holder-name");
    const sub = document.querySelector(".card-holder-sub");
    if (holder) holder.textContent = profile.fullName.toUpperCase();
    if (sub) {
      const shortSchool = profile.institution.replace(/\(.*?\)/g, "").trim();
      sub.textContent = `${shortSchool} • ${profile.level.split("•")[0].trim()}`;
    }
  }

  function openReceiptModal(html) {
    const modal = document.getElementById("receiptModal");
    const body = document.getElementById("receiptModalBody");
    if (!modal || !body) return;
    body.innerHTML = html;
    modal.classList.add("is-open");
  }

  function buildStatementHTML(profile) {
    const credited = DEFAULT_LEDGER.filter((x) => x.status === "Credited").reduce((s, x) => s + x.amount, 0);
    return `
      <div style="font-family:var(--font-body);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid var(--emerald-700);padding-bottom:14px;margin-bottom:16px;">
          <div>
            <div style="font-family:var(--font-display);font-weight:800;font-size:1.25rem;color:var(--emerald-700);">NELFUND Loan Statement</div>
            <div style="font-size:0.78rem;color:var(--text-muted);">Demo Account Statement • Official Portal: nelf.gov.ng</div>
          </div>
          <span style="font-family:var(--font-mono);font-size:0.76rem;padding:4px 9px;border-radius:6px;background:var(--emerald-100);color:var(--emerald-800);font-weight:700;">0% INTEREST</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 16px;font-size:0.84rem;margin-bottom:18px;">
          <div><strong>Student:</strong> ${esc(profile.fullName)}</div>
          <div><strong>Tracking ID:</strong> <span style="font-family:var(--font-mono);">${esc(profile.trackingId)}</span></div>
          <div><strong>Institution:</strong> ${esc(profile.institution)}</div>
          <div><strong>Matric No:</strong> ${esc(profile.matric)}</div>
          <div><strong>Session:</strong> ${esc(profile.session)}</div>
          <div><strong>Bank:</strong> ${esc(profile.bank)} (••${esc(profile.accountNo.slice(-4))})</div>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:0.8rem;margin-bottom:16px;">
          <thead>
            <tr style="background:var(--bg-subtle);text-align:left;">
              <th style="padding:8px;">Date</th>
              <th style="padding:8px;">Description</th>
              <th style="padding:8px;text-align:right;">Amount</th>
              <th style="padding:8px;">Status</th>
            </tr>
          </thead>
          <tbody>
            ${DEFAULT_LEDGER.map(
              (r) => `
              <tr style="border-bottom:1px solid var(--surface-border);">
                <td style="padding:8px;">${r.date}</td>
                <td style="padding:8px;">${r.desc}</td>
                <td style="padding:8px;text-align:right;font-family:var(--font-mono);font-weight:600;">${fmtNGN(r.amount)}</td>
                <td style="padding:8px;">${r.status}</td>
              </tr>`
            ).join("")}
          </tbody>
        </table>
        <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-radius:10px;background:var(--emerald-50);border:1px solid rgba(0,102,50,0.2);color:#064024;font-weight:700;">
          <span>Total Disbursed to Date</span>
          <span style="font-family:var(--font-mono);font-size:1.05rem;">${fmtNGN(credited)}</span>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:16px;">
          <button type="button" class="btn btn-primary btn-sm" onclick="window.print()">Print / Save PDF</button>
        </div>
      </div>`;
  }

  function initStudentDashboard() {
    const root = document.getElementById("studentDashPanel");
    if (!root) return;

    let activeTab = "overview";
    let ledgerFilter = "All";
    let dashSalary = 260000;

    function render() {
      const profile = getProfile();
      const docs = getDocs();
      const apps = getApps();
      const initials = profile.fullName
        .split(/\s+/)
        .slice(0, 2)
        .map((w) => w[0] || "")
        .join("")
        .toUpperCase();

      const totalCredited = DEFAULT_LEDGER.filter((x) => x.status === "Credited").reduce((s, x) => s + x.amount, 0);
      const upkeepCredited = DEFAULT_LEDGER.filter((x) => x.cat === "Upkeep" && x.status === "Credited").reduce((s, x) => s + x.amount, 0);
      const monthsPaid = DEFAULT_LEDGER.filter((x) => x.cat === "Upkeep" && x.status === "Credited").length;
      const welcomeText = (window.NELFUND_I18N && window.NELFUND_I18N.t("dash_welcome")) || "Welcome back";

      // Update sidebar identity
      const sideAvatar = document.getElementById("sdAvatar");
      const sideName = document.getElementById("sdName");
      const sideSub = document.getElementById("sdSub");
      if (sideAvatar) sideAvatar.textContent = initials || "AB";
      if (sideName) sideName.textContent = profile.fullName;
      if (sideSub) sideSub.textContent = `${profile.institution.match(/\(([^)]+)\)/)?.[1] || "Campus"} • ${profile.matric}`;

      document.querySelectorAll("[data-sd-tab]").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.sdTab === activeTab);
      });

      syncHeroCard(profile);

      if (activeTab === "overview") {
        const payeMo = Math.round(dashSalary * 0.1);
        root.innerHTML = `
          <div class="bounce-in-anim">
            <div class="sd-banner">
              <div>
                <div class="sd-badge-row">
                  <span class="sd-pill-ok">✓ NIN Verified</span>
                  <span class="sd-pill-ok">✓ BVN Linked</span>
                  <span class="sd-pill-gold">${esc(profile.session)} Active</span>
                </div>
                <h3 class="sd-greeting">${esc(welcomeText)}, ${esc(profile.fullName)}!</h3>
                <p style="font-size:0.86rem;opacity:0.86;">${esc(profile.institution)} • ${esc(profile.level)} • ID: <span style="font-family:var(--font-mono);">${esc(profile.trackingId)}</span></p>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-gold btn-sm" id="sdQuickPrint">${(window.NELFUND_I18N && window.NELFUND_I18N.t("dash_statement")) || "Print Statement"}</button>
                <button type="button" class="btn btn-ghost-light btn-sm" id="sdQuickApply">${(window.NELFUND_I18N && window.NELFUND_I18N.t("dash_new_app")) || "New Application"}</button>
              </div>
            </div>

            <div class="sd-kpi-grid">
              <div class="sd-kpi-card">
                <div class="sd-kpi-label">Total Disbursed (YTD)</div>
                <div class="sd-kpi-val">${fmtNGN(totalCredited)}</div>
                <div class="sd-kpi-meta">0% Interest Principal</div>
              </div>
              <div class="sd-kpi-card">
                <div class="sd-kpi-label">Tuition Settled Directly</div>
                <div class="sd-kpi-val">${fmtNGN(profile.annualTuition)}</div>
                <div class="sd-kpi-meta">Paid to School Registry</div>
              </div>
              <div class="sd-kpi-card">
                <div class="sd-kpi-label">Upkeep Credited (${monthsPaid}/9 mo)</div>
                <div class="sd-kpi-val">${fmtNGN(upkeepCredited)}</div>
                <div class="sd-kpi-meta">₦20,000 / active month</div>
              </div>
              <div class="sd-kpi-card">
                <div class="sd-kpi-label">Next Scheduled Payout</div>
                <div class="sd-kpi-val" style="color:var(--emerald-600);">Jan 22, 2027</div>
                <div class="sd-kpi-meta">Est. PAYE later: ${fmtNGN(payeMo)}/mo</div>
              </div>
            </div>

            <div class="sd-two-col">
              <div class="sd-subcard">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                  <h4 style="font-family:var(--font-display);font-weight:700;font-size:0.98rem;">Session Upkeep Progress</h4>
                  <span style="font-family:var(--font-mono);font-size:0.8rem;font-weight:700;color:var(--emerald-600);">${Math.round((monthsPaid / 9) * 100)}%</span>
                </div>
                <div class="bar-track" style="height:12px;margin-bottom:12px;">
                  <div class="bar-fill" style="width:${Math.round((monthsPaid / 9) * 100)}%"></div>
                </div>
                <p style="font-size:0.82rem;color:var(--text-secondary);margin-bottom:14px;">${monthsPaid} of 9 active months credited to ${esc(profile.bank)} (••${esc(profile.accountNo.slice(-4))}).</p>
                <div class="sd-month-dots">
                  ${["Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr"]
                    .map(
                      (m, i) => `
                      <div class="sd-m-pill ${i < monthsPaid ? "is-paid" : i === monthsPaid ? "is-next" : ""}">
                        <span>${m}</span>
                        <small>${i < monthsPaid ? "✓" : i === monthsPaid ? "…" : "•"}</small>
                      </div>`
                    )
                    .join("")}
                </div>
              </div>

              <div class="sd-subcard">
                <h4 style="font-family:var(--font-display);font-weight:700;font-size:0.98rem;margin-bottom:12px;">Recent Account Activity</h4>
                <div style="display:flex;flex-direction:column;gap:10px;">
                  ${DEFAULT_LEDGER.slice(0, 4)
                    .map(
                      (row) => `
                      <div class="sd-activity-row">
                        <div>
                          <div style="font-weight:600;font-size:0.84rem;">${row.desc}</div>
                          <div style="font-size:0.73rem;color:var(--text-muted);">${row.date} • ${row.to}</div>
                        </div>
                        <div style="text-align:right;">
                          <div style="font-family:var(--font-mono);font-weight:700;font-size:0.85rem;color:${row.status === "Credited" ? "var(--emerald-600)" : "var(--gold-700)"};">${fmtNGN(row.amount)}</div>
                          <div style="font-size:0.68rem;color:var(--text-muted);">${row.status}</div>
                        </div>
                      </div>`
                    )
                    .join("")}
                </div>
              </div>
            </div>
          </div>`;

        document.getElementById("sdQuickPrint")?.addEventListener("click", () => openReceiptModal(buildStatementHTML(profile)));
        document.getElementById("sdQuickApply")?.addEventListener("click", () => window.openNELFUNDWizard?.({ institution: profile.institution, tuition: profile.annualTuition }));
      } else if (activeTab === "ledger") {
        const rows = ledgerFilter === "All" ? DEFAULT_LEDGER : DEFAULT_LEDGER.filter((r) => r.cat === ledgerFilter);
        root.innerHTML = `
          <div class="bounce-in-anim">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
              <div>
                <h3 style="font-family:var(--font-display);font-weight:800;font-size:1.22rem;">Disbursement Ledger</h3>
                <p style="font-size:0.82rem;color:var(--text-muted);">Every tuition settlement and monthly upkeep payout</p>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                ${["All", "Tuition", "Upkeep"]
                  .map((c) => `<button type="button" class="filter-chip ${ledgerFilter === c ? "is-active" : ""}" data-ld-filter="${c}">${c}</button>`)
                  .join("")}
                <button type="button" class="btn btn-outline btn-sm" id="sdLedgerPrint">Statement</button>
              </div>
            </div>
            <div class="sd-table-wrap">
              <table class="sd-table">
                <thead>
                  <tr>
                    <th>Ref ID</th>
                    <th>Date</th>
                    <th>Description</th>
                    <th>Destination</th>
                    <th style="text-align:right;">Amount</th>
                    <th>Status</th>
                    <th>Receipt</th>
                  </tr>
                </thead>
                <tbody>
                  ${rows
                    .map(
                      (r) => `
                      <tr>
                        <td style="font-family:var(--font-mono);font-size:0.78rem;">${r.ref}</td>
                        <td>${r.date}</td>
                        <td style="font-weight:600;">${r.desc}</td>
                        <td style="color:var(--text-muted);">${r.to}</td>
                        <td style="text-align:right;font-family:var(--font-mono);font-weight:700;">${fmtNGN(r.amount)}</td>
                        <td><span class="sd-status-badge ${r.status === "Credited" ? "ok" : "pending"}">${r.status}</span></td>
                        <td><button type="button" class="btn btn-outline btn-sm" style="padding:4px 9px;font-size:0.72rem;" data-receipt-ref="${r.ref}">View</button></td>
                      </tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>`;

        root.querySelectorAll("[data-ld-filter]").forEach((b) =>
          b.addEventListener("click", () => {
            ledgerFilter = b.dataset.ldFilter;
            render();
          })
        );
        document.getElementById("sdLedgerPrint")?.addEventListener("click", () => openReceiptModal(buildStatementHTML(profile)));
        root.querySelectorAll("[data-receipt-ref]").forEach((b) =>
          b.addEventListener("click", () => {
            const item = DEFAULT_LEDGER.find((x) => x.ref === b.dataset.receiptRef);
            if (!item) return;
            openReceiptModal(`
              <div style="text-align:center;margin-bottom:16px;">
                <div style="width:52px;height:52px;border-radius:50%;background:var(--emerald-100);color:var(--emerald-700);display:grid;place-items:center;margin:0 auto 10px;font-size:1.4rem;font-weight:800;">✓</div>
                <h4 style="font-family:var(--font-display);font-size:1.2rem;font-weight:800;">Disbursement Receipt (Demo)</h4>
                <div style="font-family:var(--font-mono);font-size:0.78rem;color:var(--text-muted);">${item.ref}</div>
              </div>
              <div style="background:var(--bg-subtle);padding:16px;border-radius:14px;font-size:0.86rem;line-height:1.9;">
                <div style="display:flex;justify-content:space-between;"><span>Description</span><strong>${item.desc}</strong></div>
                <div style="display:flex;justify-content:space-between;"><span>Beneficiary</span><strong>${esc(profile.fullName)}</strong></div>
                <div style="display:flex;justify-content:space-between;"><span>Destination</span><strong>${item.to}</strong></div>
                <div style="display:flex;justify-content:space-between;"><span>Date</span><strong>${item.date}</strong></div>
                <div style="display:flex;justify-content:space-between;"><span>Status</span><strong style="color:var(--emerald-600);">${item.status}</strong></div>
                <div style="display:flex;justify-content:space-between;border-top:1px dashed var(--surface-border-strong);margin-top:8px;padding-top:8px;font-size:1rem;"><span>Amount</span><strong style="font-family:var(--font-mono);">${fmtNGN(item.amount)}</strong></div>
              </div>
              <div style="display:flex;justify-content:flex-end;margin-top:14px;">
                <button type="button" class="btn btn-primary btn-sm" onclick="window.print()">Print Receipt</button>
              </div>`);
          })
        );
      } else if (activeTab === "apps") {
        root.innerHTML = `
          <div class="bounce-in-anim">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
              <div>
                <h3 style="font-family:var(--font-display);font-weight:800;font-size:1.22rem;">Submitted Applications (${apps.length})</h3>
                <p style="font-size:0.82rem;color:var(--text-muted);">Synced live with applications created in the 5-step Demo Wizard</p>
              </div>
              <button type="button" class="btn btn-primary btn-sm" id="sdAppsNewBtn">+ New Demo Application</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:12px;">
              ${apps
                .map(
                  (a) => `
                  <div class="sd-subcard" style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;">
                    <div>
                      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                        <span style="font-family:var(--font-mono);font-size:0.82rem;font-weight:700;color:var(--emerald-700);">${esc(a.id)}</span>
                        <span class="sd-status-badge ${a.step >= 5 ? "ok" : "pending"}">${esc(a.statusText)}</span>
                      </div>
                      <div style="font-weight:700;font-size:0.96rem;margin-top:4px;">${esc(a.institution)}</div>
                      <div style="font-size:0.78rem;color:var(--text-muted);">${esc(a.student)} • Session ${esc(a.session)} • Tuition ${fmtNGN(a.tuition)} ${a.upkeep ? "• + ₦20k/mo Upkeep" : ""}</div>
                    </div>
                    <button type="button" class="btn btn-outline btn-sm" data-sd-track="${esc(a.id)}">Inspect in Tracker →</button>
                  </div>`
                )
                .join("")}
            </div>
          </div>`;

        document.getElementById("sdAppsNewBtn")?.addEventListener("click", () => window.openNELFUNDWizard?.());
        root.querySelectorAll("[data-sd-track]").forEach((btn) =>
          btn.addEventListener("click", () => {
            const input = document.getElementById("trackerInput");
            const form = document.getElementById("trackerForm");
            if (input && form) {
              input.value = btn.dataset.sdTrack;
              form.dispatchEvent(new Event("submit", { cancelable: true }));
              document.getElementById("tools")?.scrollIntoView({ behavior: "smooth" });
            }
          })
        );
      } else if (activeTab === "repay") {
        const estimatedPrincipal = profile.annualTuition * 4 + (profile.upkeepActive ? 20000 * 9 * 4 : 0);
        const monthlyPaye = Math.round(dashSalary * 0.1);
        const estMonths = Math.ceil(estimatedPrincipal / monthlyPaye);
        root.innerHTML = `
          <div class="bounce-in-anim">
            <h3 style="font-family:var(--font-display);font-weight:800;font-size:1.22rem;margin-bottom:4px;">Personal Repayment Planner</h3>
            <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:16px;">Status: <strong style="color:var(--emerald-600);">Deferred (In School — ₦0 due)</strong>. Repayment begins 2 years after NYSC completion at 0% interest.</p>
            <div class="sd-two-col">
              <div class="sd-subcard">
                <div class="slider-head">
                  <label class="slider-label" for="sdSalarySlider">Simulated Starting Salary</label>
                  <span class="slider-val" id="sdSalaryVal">${fmtNGN(dashSalary)}/mo</span>
                </div>
                <input type="range" id="sdSalarySlider" min="80000" max="1200000" step="10000" value="${dashSalary}">
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px;">
                  <div class="mini-kpi">
                    <div class="mini-kpi-label">4-Yr Principal (0%)</div>
                    <div class="mini-kpi-val">${fmtNGN(estimatedPrincipal)}</div>
                  </div>
                  <div class="mini-kpi">
                    <div class="mini-kpi-label">Monthly 10% PAYE</div>
                    <div class="mini-kpi-val" id="sdPayeOut">${fmtNGN(monthlyPaye)}</div>
                  </div>
                  <div class="mini-kpi">
                    <div class="mini-kpi-label">Est. Payoff Time</div>
                    <div class="mini-kpi-val" id="sdMonthsOut">${estMonths} mo</div>
                  </div>
                  <div class="mini-kpi">
                    <div class="mini-kpi-label">Interest Paid</div>
                    <div class="mini-kpi-val" style="color:var(--emerald-600);">₦0</div>
                  </div>
                </div>
              </div>
              <div class="sd-subcard">
                <h4 style="font-family:var(--font-display);font-weight:700;font-size:0.96rem;margin-bottom:10px;">Projected Milestone Calendar</h4>
                <div class="track-steps" style="margin-top:0;">
                  <div class="track-step-item is-done"><span class="track-dot">✓</span><span>2024–2028 • Undergraduate Studies (₦0 due)</span></div>
                  <div class="track-step-item"><span class="track-dot">2</span><span>2028–2029 • Mandatory NYSC Year (₦0 due)</span></div>
                  <div class="track-step-item"><span class="track-dot">3</span><span>2029–2031 • 2-Year Grace Period (₦0 due)</span></div>
                  <div class="track-step-item"><span class="track-dot">4</span><span>2031+ • 10% Monthly PAYE Remittance</span></div>
                </div>
              </div>
            </div>
          </div>`;

        document.getElementById("sdSalarySlider")?.addEventListener("input", (e) => {
          dashSalary = parseInt(e.target.value, 10);
          const p = Math.round(dashSalary * 0.1);
          const m = Math.ceil(estimatedPrincipal / p);
          document.getElementById("sdSalaryVal").textContent = `${fmtNGN(dashSalary)}/mo`;
          document.getElementById("sdPayeOut").textContent = fmtNGN(p);
          document.getElementById("sdMonthsOut").textContent = `${m} mo`;
        });
      } else if (activeTab === "docs") {
        root.innerHTML = `
          <div class="bounce-in-anim">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
              <div>
                <h3 style="font-family:var(--font-display);font-weight:800;font-size:1.22rem;">Documents Vault</h3>
                <p style="font-size:0.82rem;color:var(--text-muted);">${docs.length} verified records stored locally in your browser</p>
              </div>
              <button type="button" class="btn btn-primary btn-sm" id="sdUploadDocBtn">+ Upload Document</button>
              <input type="file" id="sdDocFileInput" hidden>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px;">
              ${docs
                .map(
                  (d) => `
                  <div class="sd-subcard" style="display:flex;flex-direction:column;gap:8px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <span style="font-size:1.3rem;">📄</span>
                      <span class="sd-status-badge ok">${esc(d.status)}</span>
                    </div>
                    <div style="font-weight:700;font-size:0.9rem;">${esc(d.name)}</div>
                    <div style="font-size:0.75rem;color:var(--text-muted);">${esc(d.date)} • ${esc(d.size)}</div>
                  </div>`
                )
                .join("")}
            </div>
          </div>`;

        const uBtn = document.getElementById("sdUploadDocBtn");
        const fInput = document.getElementById("sdDocFileInput");
        uBtn?.addEventListener("click", () => fInput?.click());
        fInput?.addEventListener("change", () => {
          const f = fInput.files[0];
          if (!f) return;
          const next = [
            {
              id: `d${Date.now()}`,
              name: f.name,
              status: "Verified",
              date: "Just now",
              size: `${Math.max(12, Math.round(f.size / 1024))} KB`
            },
            ...docs
          ];
          saveJSON(STORAGE_DOCS, next);
          window.showToast(`Added "${f.name}" to your Documents Vault`);
          render();
        });
      } else if (activeTab === "settings") {
        root.innerHTML = `
          <div class="bounce-in-anim">
            <h3 style="font-family:var(--font-display);font-weight:800;font-size:1.22rem;margin-bottom:4px;">Profile &amp; Bank Settings</h3>
            <p style="font-size:0.82rem;color:var(--text-muted);margin-bottom:16px;">Changes persist locally and update your Dashboard greeting and Hero 3D Loan Pass Card.</p>
            <form id="sdProfileForm">
              <div class="form-grid">
                <div class="form-field">
                  <label for="sdInName">Full Name</label>
                  <input id="sdInName" class="input-field" value="${esc(profile.fullName)}" required>
                </div>
                <div class="form-field">
                  <label for="sdInMatric">Matric Number</label>
                  <input id="sdInMatric" class="input-field" value="${esc(profile.matric)}" required>
                </div>
                <div class="form-field">
                  <label for="sdInInst">Institution</label>
                  <input id="sdInInst" class="input-field" value="${esc(profile.institution)}" required>
                </div>
                <div class="form-field">
                  <label for="sdInEmail">Email Address</label>
                  <input id="sdInEmail" type="email" class="input-field" value="${esc(profile.email)}" required>
                </div>
                <div class="form-field">
                  <label for="sdInBank">Disbursement Bank</label>
                  <select id="sdInBank" class="input-field">
                    ${["First Bank of Nigeria", "GTBank", "Access Bank", "UBA", "Zenith Bank", "OPay / Moniepoint MFB"]
                      .map((b) => `<option ${profile.bank === b ? "selected" : ""}>${b}</option>`)
                      .join("")}
                  </select>
                </div>
                <div class="form-field">
                  <label for="sdInAcct">Account Number (Demo)</label>
                  <input id="sdInAcct" class="input-field" maxlength="10" value="${esc(profile.accountNo)}" required>
                </div>
              </div>
              <div style="display:flex;flex-direction:column;gap:10px;margin:10px 0 18px;">
                <div class="toggle-row" style="margin:0;">
                  <div><div style="font-weight:600;font-size:0.86rem;">SMS Disbursement Alerts</div><div style="font-size:0.74rem;color:var(--text-muted);">Instant alert when tuition or upkeep clears</div></div>
                  <button type="button" class="switch-btn ${profile.smsAlerts ? "is-on" : ""}" data-pref="smsAlerts" aria-label="Toggle SMS alerts"></button>
                </div>
                <div class="toggle-row" style="margin:0;">
                  <div><div style="font-weight:600;font-size:0.86rem;">Monthly Email Receipts</div><div style="font-size:0.74rem;color:var(--text-muted);">Receive itemized PDF statements each cycle</div></div>
                  <button type="button" class="switch-btn ${profile.emailReceipts ? "is-on" : ""}" data-pref="emailReceipts" aria-label="Toggle email receipts"></button>
                </div>
              </div>
              <button type="submit" class="btn btn-primary sheen-btn">Save Profile Changes</button>
            </form>
          </div>`;

        const prefs = { smsAlerts: profile.smsAlerts, emailReceipts: profile.emailReceipts };
        root.querySelectorAll("[data-pref]").forEach((sw) => {
          sw.addEventListener("click", () => {
            const k = sw.dataset.pref;
            prefs[k] = !prefs[k];
            sw.classList.toggle("is-on", prefs[k]);
          });
        });

        document.getElementById("sdProfileForm")?.addEventListener("submit", (e) => {
          e.preventDefault();
          const updated = {
            ...profile,
            fullName: document.getElementById("sdInName").value.trim(),
            matric: document.getElementById("sdInMatric").value.trim(),
            institution: document.getElementById("sdInInst").value.trim(),
            email: document.getElementById("sdInEmail").value.trim(),
            bank: document.getElementById("sdInBank").value,
            accountNo: document.getElementById("sdInAcct").value.trim(),
            ...prefs
          };
          saveJSON(STORAGE_PROFILE, updated);
          window.showToast("Student profile saved & Hero 3D card updated!");
          render();
        });
      }
    }

    document.querySelectorAll("[data-sd-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.sdTab;
        render();
      });
    });

    const receiptModal = document.getElementById("receiptModal");
    document.getElementById("receiptModalClose")?.addEventListener("click", () => receiptModal?.classList.remove("is-open"));
    receiptModal?.addEventListener("click", (e) => {
      if (e.target === receiptModal) receiptModal.classList.remove("is-open");
    });

    document.addEventListener("nelfund:langchange", render);
    document.addEventListener("nelfund:appcreated", () => {
      activeTab = "apps";
      render();
    });

    render();
  }

  window.NELFUND_DASHBOARD = { init: initStudentDashboard };
})();
