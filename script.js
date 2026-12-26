/* =========================================================
   BARAKZOY NEPHROLOGY — FAST 2.5D SHOWCASE ENGINE
   Prioritized Slide-1 load · Smooth Touch Swipe · 60fps
   ========================================================= */

const WEB3FORMS_ACCESS_KEY = "93906356-d140-4887-b55a-02d0bb27b6b1";

const SLIDES = [
  {
    id: "ckd",
    index: "01",
    eyebrow: "01 · RENAL PRESERVATION",
    shortName: "Kidney Disease (CKD)",
    word: "PRESERVE",
    primary: "#1C332F",
    secondary: "#12211E",
    accent: "#C9A769",
    glow: "rgba(130, 178, 160, 0.30)",
    glow2: "rgba(201, 167, 105, 0.18)",
    headline: "Protecting Every Stage Gently",
    subhead: "Calm, proactive guidance for lasting kidney function",
    desc: "Unhurried monitoring of eGFR, creatinine, and urine protein with a personalized care plan coordinated alongside your family and primary doctor.",
    pills: ["Stages 1–5 CKD", "Lab Clarity", "Medicare Accepted"],
    metric: "Mon–Thu · 8 AM–5 PM",
    cta: "Book Kidney Visit",
    heroImg: "assets/item-01-ckd-hero.png",
    cardSummary: "Early detection and gentle monitoring to preserve remaining kidney function at every stage.",
    useAmbientVideo: true,
    accentTheme: "ckd"
  },
  {
    id: "hypertension",
    index: "02",
    eyebrow: "02 · VASCULAR BALANCE",
    shortName: "Blood Pressure",
    word: "STEADY",
    primary: "#2E2924",
    secondary: "#1C1916",
    accent: "#D4B47C",
    glow: "rgba(212, 180, 124, 0.24)",
    glow2: "rgba(155, 138, 114, 0.20)",
    headline: "Calm, Lasting Blood Pressure",
    subhead: "Precision treatment for resistant & complex hypertension",
    desc: "Gentle medication tuning and practical home monitoring tailored for adults and senior residents to protect the heart, brain, and kidneys.",
    pills: ["Resistant HTN", "Safe Med Tuning", "Senior Friendly"],
    metric: "20+ Yrs Specialist Care",
    cta: "Schedule BP Review",
    heroImg: "assets/item-02-hypertension-hero.png",
    cardSummary: "Personalized plans for stubborn or complex high blood pressure without overwhelming side effects.",
    useAmbientVideo: false,
    accentTheme: "hypertension"
  },
  {
    id: "diabetic",
    index: "03",
    eyebrow: "03 · METABOLIC CARE",
    shortName: "Diabetic Kidney Care",
    word: "PROTECT",
    primary: "#353027",
    secondary: "#221E18",
    accent: "#A9C0A6",
    glow: "rgba(169, 192, 166, 0.24)",
    glow2: "rgba(201, 178, 135, 0.16)",
    headline: "Shielding Diabetic Kidney Health",
    subhead: "Modern kidney protection for Type 1 & Type 2 diabetes",
    desc: "Coordinated care pairing urine albumin screening, blood pressure targets, and gentle nutrition guidance to keep kidneys resilient long-term.",
    pills: ["Type 1 & Type 2", "UACR Screening", "Nutrition Guidance"],
    metric: "Coordinated With PCP",
    cta: "Book Diabetes Consult",
    heroImg: "assets/item-03-diabetic-hero.png",
    cardSummary: "Targeted renal protection and lab reviews designed for patients living with diabetes.",
    useAmbientVideo: false,
    accentTheme: "diabetic"
  },
  {
    id: "dialysis",
    index: "04",
    eyebrow: "04 · CONTINUOUS CARE",
    shortName: "Dialysis & Transplant",
    word: "CLARITY",
    primary: "#1A3136",
    secondary: "#102024",
    accent: "#D5BA86",
    glow: "rgba(120, 175, 180, 0.26)",
    glow2: "rgba(213, 186, 134, 0.16)",
    headline: "Guided Dialysis & Transplant Care",
    subhead: "Regular rounding at Northeast Florida dialysis centers",
    desc: "Direct physician oversight for hemodialysis, home peritoneal dialysis, and post-transplant follow-up across Fresenius and DaVita clinics.",
    pills: ["Fresenius & DaVita", "Home PD Support", "Transplant Follow-Up"],
    metric: "4 Local Hospital Systems",
    cta: "Coordinate Care",
    heroImg: "assets/item-04-dialysis-hero.png",
    cardSummary: "Hands-on physician rounding at regional dialysis units plus pre- and post-transplant follow-up.",
    useAmbientVideo: false,
    accentTheme: "dialysis"
  },
  {
    id: "electrolyte",
    index: "05",
    eyebrow: "05 · INTERNAL HARMONY",
    shortName: "Fluid & Electrolytes",
    word: "BALANCE",
    primary: "#382E28",
    secondary: "#231C18",
    accent: "#97B7A7",
    glow: "rgba(151, 183, 167, 0.24)",
    glow2: "rgba(196, 158, 126, 0.18)",
    headline: "Comfort, Swelling & Mineral Balance",
    subhead: "Careful management of edema, sodium & potassium",
    desc: "Thorough review of ankle swelling, electrolyte labs, and every prescription or over-the-counter supplement to keep your body safely balanced.",
    pills: ["Edema Relief", "Potassium & Sodium", "Med Safety Review"],
    metric: "Ground-Level Suite A",
    cta: "Request Lab Review",
    heroImg: "assets/item-05-electrolyte-hero.png",
    cardSummary: "Calm evaluation of swelling, sodium, potassium, and kidney-safe medication adjustments.",
    useAmbientVideo: false,
    accentTheme: "electrolyte"
  }
];

function buildFloatingAccents(theme, accent) {
  const configs = {
    ckd: {
      bg: [
        { pos: "top:12%;left:14%;width:84px;", dur: "8s", delay: "0s", svg: `<svg viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="34" fill="${accent}" fill-opacity="0.26"/><circle cx="50" cy="50" r="46" stroke="${accent}" stroke-opacity="0.4" stroke-width="1.2"/></svg>` },
        { pos: "bottom:16%;right:14%;width:96px;", dur: "9s", delay: "-3s", svg: `<svg viewBox="0 0 120 120" fill="none"><path d="M60 12C35 45 26 68 60 104C94 68 85 45 60 12Z" fill="#97B7A7" fill-opacity="0.3"/></svg>` }
      ],
      fg: [
        { pos: "top:10%;right:14%;width:110px;", dur: "7.5s", delay: "-1s", svg: `<svg viewBox="0 0 140 140" fill="none"><path d="M18 112 C42 74, 86 68, 122 24" stroke="${accent}" stroke-width="2" stroke-opacity="0.65"/><path d="M64 74 C76 52, 92 46, 118 46" stroke="${accent}" stroke-width="1.4" stroke-opacity="0.5"/><circle cx="122" cy="24" r="6" fill="#DCEBE7" fill-opacity="0.8"/><circle cx="118" cy="46" r="4" fill="${accent}" fill-opacity="0.85"/></svg>` },
        { pos: "bottom:12%;left:16%;width:88px;", dur: "6.8s", delay: "-2.5s", svg: `<svg viewBox="0 0 100 100" fill="none"><path d="M50 10 C68 38, 76 56, 50 86 C24 56, 32 38, 50 10Z" fill="#82B2A0" fill-opacity="0.36" stroke="${accent}" stroke-width="1.5" stroke-opacity="0.7"/></svg>` }
      ]
    },
    hypertension: {
      bg: [
        { pos: "top:14%;right:16%;width:105px;", dur: "9s", delay: "-1s", svg: `<svg viewBox="0 0 120 120" fill="none"><circle cx="60" cy="60" r="46" stroke="${accent}" stroke-width="1.5" stroke-dasharray="4 6" stroke-opacity="0.55"/><circle cx="60" cy="60" r="28" stroke="#FAF5EC" stroke-width="1" stroke-opacity="0.3"/></svg>` },
        { pos: "bottom:16%;left:16%;width:82px;", dur: "7.5s", delay: "-4s", svg: `<svg viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="38" fill="${accent}" fill-opacity="0.18"/></svg>` }
      ],
      fg: [
        { pos: "top:12%;left:16%;width:120px;", dur: "7s", delay: "-0.8s", svg: `<svg viewBox="0 0 140 140" fill="none"><path d="M18 96 A58 58 0 0 1 116 32" stroke="${accent}" stroke-width="2" stroke-opacity="0.72"/><line x1="68" y1="22" x2="68" y2="32" stroke="${accent}" stroke-width="2"/><line x1="94" y1="26" x2="90" y2="35" stroke="${accent}" stroke-width="1.6"/><line x1="42" y1="30" x2="47" y2="38" stroke="${accent}" stroke-width="1.6"/></svg>` },
        { pos: "bottom:12%;right:14%;width:104px;", dur: "6.4s", delay: "-2s", svg: `<svg viewBox="0 0 140 60" fill="none"><path d="M4 32 H34 L48 12 L64 48 L78 24 L92 32 H136" stroke="${accent}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.78"/></svg>` }
      ]
    },
    diabetic: {
      bg: [
        { pos: "top:14%;left:16%;width:100px;", dur: "8.5s", delay: "-1.5s", svg: `<svg viewBox="0 0 120 120" fill="none"><path d="M22 96 C26 42, 62 20, 98 24 C92 66, 68 94, 22 96Z" fill="${accent}" fill-opacity="0.24"/></svg>` },
        { pos: "bottom:16%;right:15%;width:72px;", dur: "7.2s", delay: "-3.5s", svg: `<svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="24" fill="#FAF5EC" fill-opacity="0.24"/></svg>` }
      ],
      fg: [
        { pos: "top:10%;right:14%;width:112px;", dur: "7.4s", delay: "-0.5s", svg: `<svg viewBox="0 0 130 130" fill="none"><path d="M24 106 C30 48, 66 24, 108 26 C100 70, 72 98, 24 106Z" stroke="${accent}" stroke-width="1.8" stroke-opacity="0.7"/><path d="M24 106 L94 38" stroke="#DFC38E" stroke-width="1.3" stroke-opacity="0.65"/><circle cx="78" cy="54" r="6" fill="#FAF5EC" fill-opacity="0.6"/></svg>` },
        { pos: "bottom:14%;left:16%;width:76px;", dur: "6.5s", delay: "-2s", svg: `<svg viewBox="0 0 90 90" fill="none"><circle cx="45" cy="45" r="22" fill="#FAF5EC" fill-opacity="0.22" stroke="${accent}" stroke-width="1.4" stroke-opacity="0.7"/></svg>` }
      ]
    },
    dialysis: {
      bg: [
        { pos: "top:14%;right:16%;width:110px;", dur: "8.8s", delay: "-1s", svg: `<svg viewBox="0 0 160 80" fill="none"><path d="M16 40 C16 14, 58 14, 80 40 C102 66, 144 66, 144 40 C144 14, 102 14, 80 40 C58 66, 16 66, 16 40Z" stroke="${accent}" stroke-width="2" stroke-opacity="0.45"/></svg>` },
        { pos: "bottom:16%;left:16%;width:84px;", dur: "7.8s", delay: "-3s", svg: `<svg viewBox="0 0 100 100" fill="none"><circle cx="38" cy="42" r="14" fill="#97C1C4" fill-opacity="0.3"/><circle cx="66" cy="58" r="20" fill="${accent}" fill-opacity="0.2"/></svg>` }
      ],
      fg: [
        { pos: "top:12%;left:16%;width:104px;", dur: "7.2s", delay: "-1.2s", svg: `<svg viewBox="0 0 120 120" fill="none"><ellipse cx="60" cy="60" rx="46" ry="22" transform="rotate(-24 60 60)" stroke="${accent}" stroke-width="2.2" stroke-opacity="0.72"/><circle cx="96" cy="42" r="5" fill="#DCEBE7" fill-opacity="0.85"/></svg>` },
        { pos: "bottom:14%;right:15%;width:90px;", dur: "6.6s", delay: "-2.2s", svg: `<svg viewBox="0 0 100 100" fill="none"><circle cx="28" cy="66" r="7" fill="#97C1C4" fill-opacity="0.65"/><circle cx="52" cy="42" r="12" fill="none" stroke="${accent}" stroke-width="1.8" stroke-opacity="0.75"/><circle cx="76" cy="24" r="5" fill="#FAF5EC" fill-opacity="0.75"/></svg>` }
      ]
    },
    electrolyte: {
      bg: [
        { pos: "top:16%;left:16%;width:92px;", dur: "8.2s", delay: "-1s", svg: `<svg viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="34" fill="${accent}" fill-opacity="0.28"/></svg>` },
        { pos: "bottom:16%;right:16%;width:100px;", dur: "9.2s", delay: "-3s", svg: `<svg viewBox="0 0 120 120" fill="none"><path d="M14 68 Q60 112 106 42" stroke="#DFC38E" stroke-width="1.6" stroke-opacity="0.45"/></svg>` }
      ],
      fg: [
        { pos: "top:10%;right:14%;width:112px;", dur: "7.1s", delay: "-0.7s", svg: `<svg viewBox="0 0 130 130" fill="none"><circle cx="65" cy="65" r="42" stroke="#DFC38E" stroke-width="1.8" stroke-opacity="0.7"/><circle cx="65" cy="65" r="14" fill="${accent}" fill-opacity="0.52" stroke="#FAF5EC" stroke-width="1" stroke-opacity="0.5"/></svg>` },
        { pos: "bottom:14%;left:16%;width:98px;", dur: "6.4s", delay: "-2.1s", svg: `<svg viewBox="0 0 120 80" fill="none"><path d="M12 22 Q60 76 108 26" stroke="#DFC38E" stroke-width="2" stroke-opacity="0.72"/><circle cx="28" cy="36" r="8" fill="${accent}" fill-opacity="0.65"/><circle cx="94" cy="36" r="6" fill="#DFC38E" fill-opacity="0.8"/></svg>` }
      ]
    }
  };
  return configs[theme] || configs.ckd;
}

function createFallbackSVG(accent) {
  return `<svg viewBox="0 0 220 220" width="220" height="220" fill="none" aria-hidden="true">
    <circle cx="110" cy="110" r="86" stroke="${accent}" stroke-width="2" stroke-dasharray="6 8" stroke-opacity="0.55"/>
    <circle cx="110" cy="110" r="56" fill="${accent}" fill-opacity="0.14" stroke="${accent}" stroke-width="1.6" stroke-opacity="0.75"/>
    <path d="M110 74 V146 M74 110 H146" stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-opacity="0.85"/>
  </svg>`;
}

let activeIndex = 0;
let isAnimating = false;
const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const heroStage = document.getElementById("hero");
const oversizedWord = document.getElementById("oversizedWord");
const heroSubjectImg = document.getElementById("heroSubjectImg");
const heroSubjectFallback = document.getElementById("heroSubjectFallback");
const heroAmbientVideo = document.getElementById("heroAmbientVideo");
const floatBgLayer = document.getElementById("floatBgLayer");
const floatFgLayer = document.getElementById("floatFgLayer");
const leftPanel = document.getElementById("leftPanel");
const slideEyebrow = document.getElementById("slideEyebrow");
const slideHeadline = document.getElementById("slideHeadline");
const slideSubhead = document.getElementById("slideSubhead");
const slideDesc = document.getElementById("slideDesc");
const slidePills = document.getElementById("slidePills");
const slideMetric = document.getElementById("slideMetric");
const slideCtaBtn = document.getElementById("slideCtaBtn");
const counterCurrent = document.getElementById("counterCurrent");
const counterTotal = document.getElementById("counterTotal");
const progressFill = document.getElementById("progressFill");
const quickPreviewList = document.getElementById("quickPreviewList");
const thumbAvatars = document.getElementById("thumbAvatars");
const catalogGrid = document.getElementById("catalogGrid");

document.getElementById("yearSpan").textContent = new Date().getFullYear();

function buildControlsAndCatalog() {
  counterTotal.textContent = String(SLIDES.length).padStart(2, "0");

  quickPreviewList.innerHTML = SLIDES.map((s, i) => `
    <li>
      <button class="${i === 0 ? "active" : ""}" data-slide="${i}" onclick="goToSlide(${i})">
        <span class="ql-num">${s.index}</span>
        <span class="ql-name">${s.shortName}</span>
      </button>
    </li>
  `).join("");

  thumbAvatars.innerHTML = SLIDES.map((s, i) => `
    <button class="thumb-btn ${i === 0 ? "active" : ""}" data-slide="${i}" onclick="goToSlide(${i})" aria-label="Show ${s.shortName}">
      <img src="${s.heroImg}" alt="" loading="${i === 0 ? "eager" : "lazy"}" decoding="async" onerror="this.style.display='none'; this.nextElementSibling.style.display='inline';" />
      <span class="thumb-fallback" style="display:none;">${s.index}</span>
    </button>
  `).join("");

  catalogGrid.innerHTML = SLIDES.map((s, i) => `
    <article class="cat-card" style="background: linear-gradient(155deg, ${s.primary} 0%, ${s.secondary} 100%);">
      <div class="cat-cutout-wrap">
        <img src="${s.heroImg}" alt="${s.shortName}" loading="lazy" decoding="async" onerror="this.style.opacity='0';" />
      </div>
      <div class="cat-idx">${s.eyebrow}</div>
      <h3>${s.shortName}</h3>
      <p>${s.cardSummary}</p>
      <div class="cat-metric">${s.metric}</div>
      <button class="cat-explore-btn" onclick="exploreFromCatalog(${i})">Explore →</button>
    </article>
  `).join("");
}

function renderFloatingLayers(slide, isInitial = false) {
  const data = buildFloatingAccents(slide.accentTheme, slide.accent);
  const renderItems = list => list.map(item => `
    <div class="float-item" style="${item.pos} ${isInitial ? "" : "opacity:0; transform:scale(0.85) translateY(16px);"}">
      <div class="float-inner" style="--float-dur:${item.dur}; --float-delay:${item.delay};">
        ${item.svg}
      </div>
    </div>
  `).join("");

  floatBgLayer.innerHTML = renderItems(data.bg);
  floatFgLayer.innerHTML = renderItems(data.fg);

  if (!isInitial) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        floatBgLayer.querySelectorAll(".float-item").forEach(el => {
          el.style.opacity = "";
          el.style.transform = "";
        });
        floatFgLayer.querySelectorAll(".float-item").forEach(el => {
          el.style.opacity = "";
          el.style.transform = "";
        });
      });
    });
  }
}

function applyTheme(slide) {
  const root = document.documentElement;
  root.style.setProperty("--theme-primary", slide.primary);
  root.style.setProperty("--theme-secondary", slide.secondary);
  root.style.setProperty("--theme-accent", slide.accent);
  root.style.setProperty("--theme-glow", slide.glow);
  root.style.setProperty("--theme-glow-2", slide.glow2);

  if (heroAmbientVideo) {
    heroAmbientVideo.classList.toggle("is-muted-slide", !slide.useAmbientVideo);
  }
}

heroSubjectImg.addEventListener("error", () => {
  const s = SLIDES[activeIndex];
  heroSubjectImg.style.display = "none";
  heroSubjectFallback.style.display = "flex";
  heroSubjectFallback.innerHTML = createFallbackSVG(s.accent);
});
heroSubjectImg.addEventListener("load", () => {
  heroSubjectImg.style.display = "block";
  heroSubjectFallback.style.display = "none";
});

function goToSlide(targetIdx) {
  const nextIdx = (targetIdx + SLIDES.length) % SLIDES.length;
  if (nextIdx === activeIndex || isAnimating) return;
  isAnimating = true;

  const direction = nextIdx > activeIndex ? "next" : "prev";
  const exitCls = direction === "next" ? "is-exiting-next" : "is-exiting-prev";
  const slide = SLIDES[nextIdx];

  applyTheme(slide);

  document.querySelectorAll("#quickPreviewList button").forEach((b, i) => b.classList.toggle("active", i === nextIdx));
  document.querySelectorAll("#thumbAvatars .thumb-btn").forEach((b, i) => b.classList.toggle("active", i === nextIdx));
  counterCurrent.textContent = slide.index;
  progressFill.style.width = `${((nextIdx + 1) / SLIDES.length) * 100}%`;

  oversizedWord.classList.add(exitCls);
  heroSubjectImg.classList.add(exitCls);
  leftPanel.classList.add("is-updating");
  floatBgLayer.querySelectorAll(".float-item").forEach(el => el.classList.add("is-leaving"));
  floatFgLayer.querySelectorAll(".float-item").forEach(el => el.classList.add("is-leaving"));

  const swapDelay = prefersReduced ? 100 : 320;

  setTimeout(() => {
    activeIndex = nextIdx;
    oversizedWord.textContent = slide.word;
    heroSubjectImg.src = slide.heroImg;
    heroSubjectImg.alt = `${slide.shortName} sculptural 2.5D illustration`;
    if (!heroSubjectImg.complete) {
      heroSubjectFallback.innerHTML = createFallbackSVG(slide.accent);
    }

    slideEyebrow.textContent = slide.eyebrow;
    slideHeadline.textContent = slide.headline;
    slideSubhead.textContent = slide.subhead;
    slideDesc.textContent = slide.desc;
    slidePills.innerHTML = slide.pills.map(p => `<span>${p}</span>`).join("");
    slideMetric.textContent = slide.metric;
    slideCtaBtn.textContent = slide.cta;

    renderFloatingLayers(slide, false);

    requestAnimationFrame(() => {
      oversizedWord.classList.remove("is-exiting-next", "is-exiting-prev");
      heroSubjectImg.classList.remove("is-exiting-next", "is-exiting-prev");
      leftPanel.classList.remove("is-updating");
    });

    setTimeout(() => {
      isAnimating = false;
    }, prefersReduced ? 100 : 400);
  }, swapDelay);
}

function exploreFromCatalog(idx) {
  document.getElementById("hero").scrollIntoView({ behavior: "smooth" });
  setTimeout(() => goToSlide(idx), 220);
}

function openActiveSlideBooking() {
  openBookingModal(SLIDES[activeIndex].shortName);
}

document.getElementById("prevBtn").addEventListener("click", () => goToSlide(activeIndex - 1));
document.getElementById("nextBtn").addEventListener("click", () => goToSlide(activeIndex + 1));

window.addEventListener("keydown", e => {
  if (document.querySelector(".modal-backdrop.open")) {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop.open").forEach(m => m.classList.remove("open"));
    }
    return;
  }
  const tag = (document.activeElement?.tagName || "").toLowerCase();
  if (["input", "textarea", "select"].includes(tag)) return;
  if (e.key === "ArrowRight") goToSlide(activeIndex + 1);
  if (e.key === "ArrowLeft") goToSlide(activeIndex - 1);
});

// Desktop Click-and-Drag & Mobile Touch Swiping
let startX = null;
let startY = null;
let dragActive = false;

heroStage.addEventListener("pointerdown", e => {
  if (e.target.closest("a, button, input, select, textarea, .right-panel, .bottom-nav")) return;
  startX = e.clientX;
  startY = e.clientY;
  dragActive = true;
  heroStage.classList.add("is-dragging");
});

const finishSwipe = (endX, endY) => {
  if (!dragActive || startX === null) return;
  const dx = endX - startX;
  const dy = endY - startY;
  dragActive = false;
  startX = null;
  heroStage.classList.remove("is-dragging");
  if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy)) {
    if (dx < 0) goToSlide(activeIndex + 1);
    else goToSlide(activeIndex - 1);
  }
};

window.addEventListener("pointerup", e => finishSwipe(e.clientX, e.clientY));
window.addEventListener("pointercancel", () => {
  dragActive = false;
  startX = null;
  heroStage.classList.remove("is-dragging");
});

// Smooth Desktop Mouse-Move Parallax
const wordParallax = document.getElementById("wordParallax");
const subjectParallax = document.getElementById("subjectParallax");
let targetPX = 0, targetPY = 0, currPX = 0, currPY = 0;

if (!prefersReduced && window.matchMedia("(pointer: fine)").matches) {
  heroStage.addEventListener("pointermove", e => {
    const r = heroStage.getBoundingClientRect();
    targetPX = ((e.clientX - r.left) / r.width) - 0.5;
    targetPY = ((e.clientY - r.top) / r.height) - 0.5;
  });
  heroStage.addEventListener("pointerleave", () => {
    targetPX = 0;
    targetPY = 0;
  });

  function updateParallax() {
    currPX += (targetPX - currPX) * 0.08;
    currPY += (targetPY - currPY) * 0.08;
    wordParallax.style.transform = `translate3d(${currPX * -14}px, ${currPY * -8}px, 0)`;
    subjectParallax.style.transform = `translate3d(${currPX * 20}px, ${currPY * 14}px, 0)`;
    floatBgLayer.style.transform = `translate3d(${currPX * -22}px, ${currPY * -14}px, 0)`;
    floatFgLayer.style.transform = `translate3d(${currPX * 38}px, ${currPY * 24}px, 0)`;
    requestAnimationFrame(updateParallax);
  }
  requestAnimationFrame(updateParallax);
}

const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 48);
}, { passive: true });

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const navLinks = document.getElementById("navLinks");
mobileMenuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

function toggleFontSize() {
  document.documentElement.classList.toggle("large-text");
  const btn = document.getElementById("fontToggleBtn");
  btn.textContent = document.documentElement.classList.contains("large-text") ? "A-" : "A+";
}

// 4-Language Switcher (EN / ES / FR / Persian)
const originalI18n = {};
const I18N_MAP = {
  es: {
    banner: "<strong>Idioma Español:</strong> Atención cálida y certificada de riñones e hipertensión con el Dr. Ahmad S. Barakzoy en Orange Park, FL · Tel: <strong>(904) 579-3578</strong> · Lun–Jue 8 AM–5 PM.",
    nav_showcase: "Especialidades",
    nav_catalog: "Catálogo",
    nav_physician: "Dr. Barakzoy",
    nav_forms: "Formularios",
    nav_contact: "Contacto",
    nav_cta: "Pedir Cita",
    lbl_key_metric: "Horario / Detalle",
    quick_title: "Departamentos",
    swipe_hint: "Deslizar · ← →",
    cat_eyebrow: "Nuestras Especialidades",
    cat_title: "Cuidado Renal y de Presión Arterial",
    cat_sub: "Seleccione cualquier área para explorarla en la pantalla interactiva superior.",
    stat_years: "Años de Experiencia",
    stat_board: "Certificación ABIM",
    stat_langs: "Idiomas Hablados",
    stat_hours: "Lun–Jue 8 AM–5 PM",
    doc_eyebrow: "Filosofía Médica",
    forms_eyebrow: "Preparación Sencilla",
    forms_title: "Guía, Seguros y Formularios",
    forms_sub: "Información clara y nueve formularios descargables en Word.",
    cta_headline: "¿Listo para un Cuidado Renal Tranquilo?",
    form_heading: "Envíe un Mensaje a la Oficina"
  },
  fr: {
    banner: "<strong>Langue Française :</strong> Soins néphrologiques et tension artérielle avec le Dr Ahmad S. Barakzoy à Orange Park, FL · Tél : <strong>(904) 579-3578</strong> · Lun–Jeu 8h–17h.",
    nav_showcase: "Présentation",
    nav_catalog: "Spécialités",
    nav_physician: "Dr Barakzoy",
    nav_forms: "Formulaires",
    nav_contact: "Contact",
    nav_cta: "Rendez-vous",
    lbl_key_metric: "Détail Clé",
    quick_title: "Départements",
    swipe_hint: "Glisser · ← →",
    cat_eyebrow: "Nos Spécialités",
    cat_title: "Soins Rénaux et Tension Artérielle",
    cat_sub: "Sélectionnez un domaine pour l'explorer sur la scène interactive ci-dessus.",
    stat_years: "Ans d'Expérience",
    stat_board: "Certification ABIM",
    stat_langs: "Langues Parlées",
    stat_hours: "Lun–Jeu 8h–17h",
    doc_eyebrow: "Philosophie Médicale",
    forms_eyebrow: "Préparation Simple",
    forms_title: "Guide, Assurances et Formulaires",
    forms_sub: "Informations claires et neuf formulaires Word téléchargeables.",
    cta_headline: "Prêt pour des Soins Rénaux Sereins ?",
    form_heading: "Écrire à Notre Cabinet"
  },
  fa: {
    banner: "<strong>زبان فارسی / دری:</strong> مراقبت صمیمی و تخصصی امراض گرده و فشار خون با داکتر احمد شاه بارکزی · اورنج پارک، فلوریدا · تلفن: <strong>(904) 579-3578</strong> · دوشنبه–پنج‌شنبه ۸ صبح تا ۵ عصر.",
    nav_showcase: "نمایش ویژه",
    nav_catalog: "تخصص‌ها",
    nav_physician: "داکتر بارکزی",
    nav_forms: "فورم‌ها",
    nav_contact: "تماس",
    nav_cta: "گرفتن نوبت",
    lbl_key_metric: "جزئیات کلیدی",
    quick_title: "بخش‌های درمانی",
    swipe_hint: "بکشید · ← →",
    cat_eyebrow: "تخصص‌های ما",
    cat_title: "مراقبت تخصصی گرده و فشار خون",
    cat_sub: "روی هر بخش کلیک کنید تا در صحنه اصلی بالا نمایش داده شود.",
    stat_years: "سال تجربه طبی",
    stat_board: "بورد تخصصی ABIM",
    stat_langs: "زبان‌های قابل صحبت",
    stat_hours: "دوشنبه–پنج‌شنبه ۸–۵",
    doc_eyebrow: "فلسفه پزشکی",
    forms_eyebrow: "آمادگی آسان",
    forms_title: "راهنمای بیماران، بیمه و فورم‌ها",
    forms_sub: "اطلاعات شفاف و ۹ فورم قابل دانلود مایکروسافت ورد.",
    cta_headline: "آماده برای مراقبت آرام و مطمئن از گرده‌ها؟",
    form_heading: "ارسال پیام به دفتر کلینیک"
  }
};

function changeSiteLanguage(lang, btn) {
  document.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";

  const banner = document.getElementById("langBanner");
  const bannerText = document.getElementById("langBannerText");
  if (lang === "en") {
    banner.style.display = "none";
  } else {
    banner.style.display = "block";
    bannerText.innerHTML = I18N_MAP[lang].banner;
  }

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (!originalI18n[key]) originalI18n[key] = el.textContent;
    el.textContent = lang === "en" ? originalI18n[key] : (I18N_MAP[lang][key] || originalI18n[key]);
  });
}

function switchTab(id, btn) {
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".tab-pill").forEach(b => {
    b.classList.remove("active");
    b.setAttribute("aria-selected", "false");
  });
  document.getElementById(id).classList.add("active");
  btn.classList.add("active");
  btn.setAttribute("aria-selected", "true");
}

function openBookingModal(reason = "") {
  if (reason) document.getElementById("bReason").value = reason;
  document.getElementById("bookingModal").classList.add("open");
}

function closeModal(id, event, force = false) {
  if (force || event.target.id === id) {
    document.getElementById(id).classList.remove("open");
  }
}

const LEGAL_CONTENT = {
  privacy: `<h3>Website Privacy Policy &amp; HIPAA</h3><p class="modal-sub">Ahmad S. Barakzoy, M.D., LLC protects your Protected Health Information under HIPAA and Florida law. This site collects only voluntary contact details submitted for scheduling or general questions and never shares visitor data with marketers. Full HIPAA Notice copies are available at our clinic and as Form BN-05.</p>`,
  terms: `<h3>Terms of Use &amp; Medical Disclaimer</h3><p class="modal-sub">Information on this site is provided for patient convenience and general education and does not establish a physician-patient relationship prior to an evaluation. For medical emergencies, dial 911 immediately.</p>`,
  gfe: `<h3>Good Faith Estimate Notice (No Surprises Act)</h3><p class="modal-sub">Uninsured or self-pay patients have the right to receive a written Good Faith Estimate detailing expected charges prior to scheduled non-emergency care. Call (904) 579-3578 (Mon–Thu, 8 AM–5 PM) for details.</p>`
};

function openLegalModal(type) {
  document.getElementById("legalModalBody").innerHTML = LEGAL_CONTENT[type];
  document.getElementById("legalModal").classList.add("open");
}

async function handleBookingSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById("bookingSubmitBtn");
  const fb = document.getElementById("bookingFeedback");
  const patientName = document.getElementById("bName").value;
  const patientPhone = document.getElementById("bPhone").value;

  btn.disabled = true;
  btn.textContent = "Sending Request...";

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `New Appointment Request: ${patientName}`,
        from_name: "Barakzoy Nephrology Showcase Site",
        Patient_Name: patientName,
        Callback_Phone: patientPhone,
        Visit_Type: document.getElementById("bType").value,
        Reason: document.getElementById("bReason").value || "Not specified",
        Insurance_and_Preferred_Day: document.getElementById("bNotes").value || "Not specified"
      })
    });
    const data = await res.json();
    fb.style.display = "block";
    if (data.success) {
      fb.innerHTML = `Thank you, <strong>${patientName}</strong>! We received your request and will call <strong>${patientPhone}</strong> shortly to confirm your visit.`;
      e.target.reset();
    } else {
      fb.textContent = "Please call (904) 579-3578 (Mon–Thu, 8 AM–5 PM) to schedule directly.";
    }
  } catch {
    fb.style.display = "block";
    fb.textContent = "Please call (904) 579-3578 (Mon–Thu, 8 AM–5 PM) to schedule directly.";
  }

  btn.disabled = false;
  btn.textContent = "Submit Appointment Request";
}

async function handleContactSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById("contactSubmitBtn");
  const fb = document.getElementById("contactFeedback");
  const email = document.getElementById("cEmail").value;

  btn.disabled = true;
  btn.textContent = "Sending...";

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `Website Message: ${document.getElementById("cSubject").value}`,
        from_name: "Barakzoy Nephrology Contact Form",
        replyto: email,
        Name: document.getElementById("cName").value,
        Email: email,
        Phone: document.getElementById("cPhone").value,
        Topic: document.getElementById("cSubject").value,
        Message: document.getElementById("cMessage").value
      })
    });
    const data = await res.json();
    fb.style.display = "block";
    if (data.success) {
      fb.textContent = "Thank you! Your message was sent directly to Barakzoy Nephrology.";
      e.target.reset();
    } else {
      fb.textContent = "Unable to send online right now—please call (904) 579-3578.";
    }
  } catch {
    fb.style.display = "block";
    fb.textContent = "Unable to send online right now—please call (904) 579-3578.";
  }

  btn.disabled = false;
  btn.textContent = "Send Message to Office";
}

// Fast Init + Deferred Background Preloading
window.addEventListener("DOMContentLoaded", () => {
  buildControlsAndCatalog();
  applyTheme(SLIDES[0]);
  renderFloatingLayers(SLIDES[0], true);

  const preloader = document.getElementById("preloader");
  let dismissed = false;
  const dismissPreloader = () => {
    if (dismissed) return;
    dismissed = true;
    preloader.classList.add("hidden");
  };

  if (heroSubjectImg.complete) {
    setTimeout(dismissPreloader, 180);
  } else {
    heroSubjectImg.addEventListener("load", dismissPreloader, { once: true });
    heroSubjectImg.addEventListener("error", dismissPreloader, { once: true });
    setTimeout(dismissPreloader, 450);
  }
});

window.addEventListener("load", () => {
  const warmNextSlides = () => {
    SLIDES.slice(1).forEach((slide, idx) => {
      setTimeout(() => {
        const img = new Image();
        img.decoding = "async";
        img.src = slide.heroImg;
      }, (idx + 1) * 350);
    });
  };

  if ("requestIdleCallback" in window) {
    requestIdleCallback(warmNextSlides, { timeout: 1500 });
  } else {
    setTimeout(warmNextSlides, 700);
  }

  const saveData = navigator.connection && navigator.connection.saveData;
  if (heroAmbientVideo && !saveData && !prefersReduced && window.innerWidth > 900) {
    setTimeout(() => {
      const source = heroAmbientVideo.querySelector("source");
      if (source && source.dataset.src) {
        source.src = source.dataset.src;
        heroAmbientVideo.load();
        heroAmbientVideo.play().then(() => {
          heroAmbientVideo.classList.add("is-ready");
        }).catch(() => {});
      }
    }, 1400);
  }
});
