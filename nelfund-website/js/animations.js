/* ==========================================================================
   NELFUND Animation Engine
   - 3D Perspective Canvas Network Mesh
   - Scroll Fade-In IntersectionObserver + Timeline Drawer
   - Tabular Number Counters
   - Magnetic Buttons & Spotlight Hover Tracking
   - Interactive 3D Loan Card Tilt + Click Flip
   - Program Card 3D Tilt
   - Button Ripple, Toasts & Confetti Burst
   ========================================================================== */

(function () {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Toast System ---------- */
  window.showToast = function (message, type = "success") {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast toast-enter";
    const accent = type === "warn" ? "#f0b941" : type === "error" ? "#f87171" : "#4ade80";
    toast.innerHTML = `
      <span style="width:9px;height:9px;border-radius:50%;background:${accent};flex-shrink:0;"></span>
      <span>${message}</span>
    `;
    container.appendChild(toast);
    setTimeout(() => {
      toast.classList.remove("toast-enter");
      toast.classList.add("toast-exit");
      setTimeout(() => toast.remove(), 320);
    }, 3400);
  };

  /* ---------- Confetti Engine ---------- */
  window.launchConfetti = function () {
    if (prefersReduced) return;
    const canvas = document.getElementById("confettiCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ["#16a34a", "#4ade80", "#f0b941", "#006632", "#ffffff", "#bbf7d0"];
    const pieces = Array.from({ length: 110 }, () => ({
      x: canvas.width * (0.25 + Math.random() * 0.5),
      y: canvas.height * 0.32,
      vx: (Math.random() - 0.5) * 14,
      vy: -Math.random() * 14 - 4,
      size: Math.random() * 8 + 4,
      rot: Math.random() * 360,
      vrot: (Math.random() - 0.5) * 12,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.36;
        p.vx *= 0.99;
        p.rot += p.vrot;
        if (frame > 65) p.alpha -= 0.025;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        ctx.restore();
      });
      frame++;
      if (frame < 120) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  };

  /* ---------- 3D Hero Particle Mesh Canvas ---------- */
  function initHeroCanvas() {
    const canvas = document.getElementById("heroCanvas");
    if (!canvas || prefersReduced) return;
    const ctx = canvas.getContext("2d");
    let w, h;
    let mx = 0, my = 0;
    const count = window.innerWidth < 768 ? 34 : 64;
    const nodes = [];

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      w = canvas.width = rect.width;
      h = canvas.height = rect.height;
    }
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        z: Math.random() * 1.4 + 0.4,
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.38,
        gold: i % 9 === 0
      });
    }

    canvas.parentElement.addEventListener("mousemove", (e) => {
      const rect = canvas.parentElement.getBoundingClientRect();
      mx = (e.clientX - rect.left - w / 2) * 0.025;
      my = (e.clientY - rect.top - h / 2) * 0.025;
    });

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx * a.z;
        a.y += a.vy * a.z;
        if (a.x < -20) a.x = w + 20;
        if (a.x > w + 20) a.x = -20;
        if (a.y < -20) a.y = h + 20;
        if (a.y > h + 20) a.y = -20;

        const ax = a.x + mx * a.z;
        const ay = a.y + my * a.z;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const bx = b.x + mx * b.z;
          const by = b.y + my * b.z;
          const dx = ax - bx;
          const dy = ay - by;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(74, 222, 128, ${(1 - dist / 135) * 0.16})`;
            ctx.lineWidth = 0.85;
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(ax, ay, a.z * 2.1, 0, Math.PI * 2);
        ctx.fillStyle = a.gold ? "rgba(240, 185, 65, 0.72)" : "rgba(134, 239, 172, 0.58)";
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  /* ---------- Interactive 3D Hero Loan Card Tilt & Flip ---------- */
  function initHeroLoanCard() {
    const card = document.getElementById("loanCard3D");
    if (!card) return;
    const glares = card.querySelectorAll(".card-holo-glare");

    card.addEventListener("mousemove", (e) => {
      if (prefersReduced) return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * 18;
      const ry = (px - 0.5) * 20;
      card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`;
      glares.forEach((g) => {
        g.style.setProperty("--glare-x", `${px * 100}%`);
        g.style.setProperty("--glare-y", `${py * 100}%`);
      });
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg)";
    });

    card.addEventListener("click", () => {
      card.classList.toggle("is-flipped");
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        card.classList.toggle("is-flipped");
      }
    });
  }

  /* ---------- 3D Tilt Program Cards ---------- */
  function initTiltCards() {
    if (prefersReduced || window.innerWidth < 900) return;
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 8;
        const ry = (px - 0.5) * 9;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-5px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* ---------- Spotlight Hover Tracking (Event-Delegated for Dynamic Cards) ---------- */
  function initSpotlightCards() {
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".spotlight-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  }

  /* ---------- Magnetic Buttons ---------- */
  function initMagneticButtons() {
    if (prefersReduced || window.innerWidth < 900) return;
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const dy = (e.clientY - rect.top - rect.height / 2) * 0.18;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  }

  /* ---------- Button Micro Ripple ---------- */
  function initRipples() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn");
      if (!btn || prefersReduced) return;
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement("span");
      const size = Math.max(rect.width, rect.height) * 0.65;
      ripple.className = "ripple-el";
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  }

  /* ---------- Scroll Reveal Observer + Counters ---------- */
  function animateCounter(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = "1";
    const target = parseFloat(el.dataset.target);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    if (prefersReduced) {
      el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
      return;
    }
    const dur = 1650;
    const start = performance.now();
    function step(now) {
      const t = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 3.5);
      const val = target * eased;
      el.textContent = `${prefix}${val.toLocaleString("en-NG", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      })}${suffix}`;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function initScrollReveals() {
    const revealEls = document.querySelectorAll(".reveal, .stagger-children");
    const counterEls = document.querySelectorAll(".counter");

    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      counterEls.forEach(animateCounter);
      return;
    }

    const revObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
    );
    revealEls.forEach((el) => revObs.observe(el));

    const cntObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            cntObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    counterEls.forEach((el) => cntObs.observe(el));
  }

  /* ---------- Scroll Progress, Navbar State, Timeline Drawer & Ring ---------- */
  function initScrollHandlers() {
    const progressFill = document.getElementById("scrollProgressFill");
    const navbar = document.getElementById("navbar");
    const topBtn = document.getElementById("scrollTopBtn");
    const topRing = document.getElementById("scrollTopRingCircle");
    const timelineWrap = document.getElementById("timelineWrap");
    const timelineFill = document.getElementById("timelineLineFill");
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");
    const ringCircumference = 2 * Math.PI * 20;

    if (topRing) {
      topRing.style.strokeDasharray = `${ringCircumference}`;
      topRing.style.strokeDashoffset = `${ringCircumference}`;
    }

    function onScroll() {
      const y = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min((y / docH) * 100, 100) : 0;

      if (progressFill) progressFill.style.width = `${pct}%`;
      if (navbar) navbar.classList.toggle("is-scrolled", y > 24);
      if (topBtn) topBtn.classList.toggle("is-visible", y > 480);
      if (topRing) {
        topRing.style.strokeDashoffset = `${ringCircumference * (1 - pct / 100)}`;
      }

      if (timelineWrap && timelineFill) {
        const rect = timelineWrap.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = Math.max(0, Math.min(1, (vh * 0.72 - rect.top) / rect.height));
        timelineFill.style.height = `${progress * 100}%`;
      }

      let current = "hero";
      sections.forEach((sec) => {
        if (y >= sec.offsetTop - 160) current = sec.id;
      });
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${current}`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (topBtn) {
      topBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ---------- Kinetic Hero Phrase Rotator ---------- */
  function initKineticPhrase() {
    const el = document.getElementById("kineticPhrase");
    if (!el) return;
    const phrases = [
      "0% Interest Tuition Loans",
      "₦20,000 Monthly Upkeep",
      "All 36 States & FCT Covered",
      "Repay 2 Years Post-NYSC",
      "Zero Collateral Required"
    ];
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % phrases.length;
      el.textContent = phrases[idx];
    }, 3400);
  }

  window.NELFUND_ANIMS = {
    init() {
      initHeroCanvas();
      initHeroLoanCard();
      initTiltCards();
      initSpotlightCards();
      initMagneticButtons();
      initRipples();
      initScrollReveals();
      initScrollHandlers();
      initKineticPhrase();
    }
  };
})();
