/**
 * Wallelgn Melese Tema — Josh Comeau Inspired Portfolio
 * Features:
 * - Category & live search filtering for Publications
 * - Subtle Web Audio API tactile micro-sounds (toggleable!)
 * - Staggered light/dark mode transition
 * - One-click BibTeX copy with toast feedback
 * - Supabase PostgREST contact form with mailto fallback
 */

const SUPABASE_CONFIG = {
  url: "", // Optional: "https://jzueersxcuzfcuhvgntv.supabase.co"
  anonKey: "", // Optional: Supabase public anon key
  table: "contact_messages"
};

const PUBLICATIONS = [
  {
    status: "published",
    firstAuthor: true,
    year: 2026,
    categories: ["published", "first-author", "climate-ai", "wildfire", "cmip6", "spatial-ml"],
    title: "A machine learning model for early season wildfire risk in Ghana's Guinea savannah assessing discrimination, operational prevalence, spatial transferability, and CMIP6 climate scenarios",
    authors: "Tema, W. M., Bradshaw, S., Arya, E., Nuakoh, B. W., Awuah-Mensah, Y. K., Tan, W. H., Fouedjio, F., and Afrifa-Yamoah, E.",
    venue: "Scientific Reports · 20 Oct 2026",
    summary: "Harmonises 24 years of MODIS, ERA5-Land, CHIRPS, FLDAS multi-depth soil moisture, SRTM, and human-access data into 123 features, introducing Bayes-rule operational prevalence calibration and spatial ablation diagnostics.",
    doi: "10.1038/s41598-026-73176-5",
    url: "https://doi.org/10.1038/s41598-026-73176-5",
    bibtex: `@article{tema2026wildfire,\n  author = {Tema, Wallelgn Melese and Bradshaw, Stephen and Arya, Emet and Nuakoh, Bright Wiredu and Awuah-Mensah, Yaw Kwaafo and Tan, Wei Hong and Fouedjio, Francky and Afrifa-Yamoah, Ebenezer},\n  title = {A machine learning model for early season wildfire risk in Ghana's Guinea savannah assessing discrimination, operational prevalence, spatial transferability, and CMIP6 climate scenarios},\n  journal = {Scientific Reports},\n  year = {2026},\n  doi = {10.1038/s41598-026-73176-5}\n}`
  },
  {
    status: "preprint",
    firstAuthor: true,
    year: 2026,
    categories: ["preprint", "first-author", "climate-ai", "agriculture", "cmip6", "spatial-ml"],
    title: "Spatial Upscaling and Mechanistic TreeSHAP Attribution of Process-Based Maize and Sorghum Climate Risk Across the Omo–Gibe Basin, Ethiopia",
    authors: "Tema, W. M.",
    venue: "EarthArXiv Preprint · Dec 2026",
    summary: "Leak-free, proxy-free four-model ensemble surrogate (R² = 0.835, ROC-AUC = 0.968) trained on 3,984 APSIM NextGen runs, pairing 250 m MapSPAM yield projections with isotonic-calibrated crop-failure probabilities and TreeSHAP interactions.",
    doi: "10.31223/X5NJ97",
    url: "https://doi.org/10.31223/X5NJ97",
    bibtex: `@misc{tema2026treeshap,\n  author = {Tema, Wallelgn Melese},\n  title = {Spatial Upscaling and Mechanistic TreeSHAP Attribution of Process-Based Maize and Sorghum Climate Risk Across the Omo-Gibe Basin, Ethiopia},\n  publisher = {EarthArXiv},\n  year = {2026},\n  doi = {10.31223/X5NJ97}\n}`
  },
  {
    status: "published",
    firstAuthor: true,
    year: 2026,
    categories: ["published", "first-author", "climate-ai"],
    title: "Assessment of carbon footprint in higher education: a case study of Addis Ababa Science and Technology University",
    authors: "Tema, W. M., et al.",
    venue: "Journal of Nature-Based Solutions and Innovations, 2(1) · 2026",
    summary: "Quantifies institutional greenhouse gas emissions and evaluates actionable decarbonization pathways across university energy, transport, and operations.",
    doi: "10.65555/qkftyb78",
    url: "https://doi.org/10.65555/qkftyb78",
    bibtex: `@article{tema2026carbon,\n  author = {Tema, Wallelgn Melese and others},\n  title = {Assessment of carbon footprint in higher education: a case study of Addis Ababa Science and Technology University},\n  journal = {Journal of Nature-Based Solutions and Innovations},\n  volume = {2},\n  number = {1},\n  year = {2026},\n  doi = {10.65555/qkftyb78}\n}`
  },
  {
    status: "published",
    firstAuthor: false,
    year: 2026,
    categories: ["published", "climate-ai"],
    title: "Disaggregating cooking transitions: urban and rural energy demand and emissions pathways in Ghana",
    authors: "Musah, M., Kiley, F., Plazas-Niño, F., Savanur, S. G., and Tema, W. M.",
    venue: "Cambridge University Press · 2026",
    summary: "Disaggregates household cooking energy transitions across urban and rural Ghana to evaluate clean-cooking adoption and emission reduction pathways.",
    doi: "",
    url: "",
    bibtex: `@article{musah2026cooking,\n  author = {Musah, M. and Kiley, F. and Plazas-Ni{\\~n}o, F. and Savanur, S. G. and Tema, Wallelgn Melese},\n  title = {Disaggregating cooking transitions: urban and rural energy demand and emissions pathways in Ghana},\n  publisher = {Cambridge University Press},\n  year = {2026}\n}`
  },
  {
    status: "published",
    firstAuthor: true,
    year: 2026,
    categories: ["published", "first-author", "cmip6", "climate-ai"],
    title: "Directional Assessment of Future Extreme Rainfall and Drought Hazards in Wadi Mekerra Basin (Western Algeria) Using an Empirical Model and Bias-Corrected CMIP6 Projections",
    authors: "Tema, W. M., Mahdi, A., Osman, M., and Balla, A.",
    venue: "Hydrology and Water Resources (Scilight Press) · Accepted 25 Dec 2026 (HWR-26090314)",
    summary: "Evaluates directional shifts in extreme rainfall and drought hazards across Western Algeria's Wadi Mekerra Basin using an empirical model and bias-corrected CMIP6 projections.",
    doi: "",
    url: "",
    bibtex: `@article{tema2026wadimekerra,\n  author = {Tema, Wallelgn Melese and Mahdi, A. and Osman, M. and Balla, A.},\n  title = {Directional Assessment of Future Extreme Rainfall and Drought Hazards in Wadi Mekerra Basin (Western Algeria) Using an Empirical Model and Bias-Corrected CMIP6 Projections},\n  journal = {Hydrology and Water Resources},\n  publisher = {Scilight Press},\n  note = {Accepted 25 Dec 2026, MS HWR-26090314},\n  year = {2026}\n}`
  },
  {
    status: "preprint",
    firstAuthor: false,
    year: 2026,
    categories: ["preprint", "cmip6", "spatial-ml"],
    title: "Diagnosing SWAT+ reservoir sedimentation and CMIP6 climate sensitivity under gridded calibration in Ethiopia's Omo–Gibe hydropower cascade",
    authors: "Co-author (with Tema, W. M.)",
    venue: "Hydrology and Water Resources (Scilight Press) · Submitted 26 Dec 2026 (HWR-26120267)",
    summary: "Diagnoses SWAT+ reservoir sedimentation dynamics and CMIP6 climate sensitivity under gridded calibration across Ethiopia's Omo–Gibe hydropower cascade.",
    doi: "",
    url: "",
    bibtex: `@unpublished{tema2026swatplus,\n  author = {Tema, Wallelgn Melese and co-authors},\n  title = {Diagnosing SWAT+ reservoir sedimentation and CMIP6 climate sensitivity under gridded calibration in Ethiopia's Omo-Gibe hydropower cascade},\n  note = {Submitted 26 Dec 2026, Hydrology and Water Resources (HWR-26120267)},\n  year = {2026}\n}`
  },
  {
    status: "preprint",
    firstAuthor: true,
    year: 2026,
    categories: ["preprint", "first-author", "agriculture", "cmip6"],
    title: "Climate Change Impacts and Management Adaptation of Maize and Sorghum Across Agro-Ecological Zones in Ethiopia's Omo-Gibe Basin",
    authors: "Tema, W. M.",
    venue: "Scientific Reports (Under Review) · EarthArXiv #16542",
    summary: "Stratifies 60 soil–climate profiles across Lowland, Midland, and Highland zones (3,984 APSIM NextGen simulations) showing how rainfall-triggered sowing and split nitrogen mitigate end-century yield losses.",
    doi: "",
    url: "",
    bibtex: `@unpublished{tema2026apsim,\n  author = {Tema, Wallelgn Melese},\n  title = {Climate Change Impacts and Management Adaptation of Maize and Sorghum Across Agro-Ecological Zones in Ethiopia's Omo-Gibe Basin},\n  note = {Under review, Scientific Reports},\n  year = {2026}\n}`
  },
  {
    status: "preprint",
    firstAuthor: false,
    year: 2026,
    categories: ["preprint", "agriculture"],
    title: "Climate Change Impact Assessment: Rain-fed Smallholder Agriculture in the Omo-Gibe Basin, Ethiopia",
    authors: "Tema, W. M. et al.",
    venue: "Journal on Belt and Road: Pull and Push (SUN) · Under Review",
    summary: "Assesses climate vulnerabilities and smallholder adaptation dynamics for rain-fed agricultural livelihoods across the Omo-Gibe Basin.",
    doi: "",
    url: "",
    bibtex: `@unpublished{tema2026smallholder,\n  author = {Tema, Wallelgn Melese and others},\n  title = {Climate Change Impact Assessment: Rain-fed Smallholder Agriculture in the Omo-Gibe Basin, Ethiopia},\n  note = {Under review, Journal on Belt and Road: Pull and Push},\n  year = {2026}\n}`
  },
  {
    status: "preprint",
    firstAuthor: false,
    year: 2026,
    categories: ["preprint", "climate-ai", "spatial-ml"],
    title: "Predictive Spatial Machine Learning in the Era of Big Data: A Critical Analysis of Methods, Technical Advances, and Research Frontiers for Geophysical Applications",
    authors: "Co-author (with Tema, W. M.)",
    venue: "Acta Geophysica · Under Review",
    summary: "Critically synthesizes methodological frontiers, spatial validation pitfalls, and geophysical applications of predictive spatial machine learning.",
    doi: "",
    url: "",
    bibtex: `@unpublished{tema2026spatialml,\n  author = {Tema, Wallelgn Melese and co-authors},\n  title = {Predictive Spatial Machine Learning in the Era of Big Data: A Critical Analysis of Methods, Technical Advances, and Research Frontiers for Geophysical Applications},\n  note = {Under review, Acta Geophysica},\n  year = {2026}\n}`
  },
  {
    status: "preprint",
    firstAuthor: false,
    year: 2026,
    categories: ["preprint", "climate-ai", "spatial-ml"],
    title: "Reinforcement Learning for Spatial Decision Making: Methodological Gaps in GIScience and a Research Agenda",
    authors: "Co-author (with Tema, W. M.)",
    venue: "Transactions in GIS · Under Review (TGIS-26-01063)",
    summary: "Examines methodological gaps and outlines a research agenda for applying reinforcement learning to complex spatial decision-making problems.",
    doi: "",
    url: "",
    bibtex: `@unpublished{tema2026rlgis,\n  author = {Tema, Wallelgn Melese and co-authors},\n  title = {Reinforcement Learning for Spatial Decision Making: Methodological Gaps in GIScience and a Research Agenda},\n  note = {Under review, Transactions in GIS (TGIS-26-01063)},\n  year = {2026}\n}`
  },
  {
    status: "preprint",
    firstAuthor: false,
    year: 2026,
    categories: ["preprint", "climate-ai", "spatial-ml"],
    title: "SC-PaCMAP: Data-Adaptive Spatial-Continuity Dimension Reduction for Spatial Data",
    authors: "Co-author (with Tema, W. M.)",
    venue: "Artificial Intelligence in Geosciences · Under Review",
    summary: "Proposes a spatially continuous, data-adaptive dimensionality reduction method tailored for high-dimensional geoscience datasets.",
    doi: "",
    url: "",
    bibtex: `@unpublished{tema2026scpacmap,\n  author = {Tema, Wallelgn Melese and co-authors},\n  title = {SC-PaCMAP: Data-Adaptive Spatial-Continuity Dimension Reduction for Spatial Data},\n  note = {Under review, Artificial Intelligence in Geosciences},\n  year = {2026}\n}`
  }
];

let state = {
  category: "all",
  query: "",
  showAll: false,
  soundEnabled: true
};

// Gentle Web Audio API micro-sounds (like joshwcomeau.com)
let audioCtx = null;
function playPop(freq = 540, duration = 0.045) {
  if (!state.soundEnabled) return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!audioCtx) audioCtx = new AudioContext();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.25, audioCtx.currentTime + duration);
    gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch {
    // Audio unavailable
  }
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

function getFilteredPublications() {
  return PUBLICATIONS.filter((p) => {
    const catMatch = state.category === "all" || p.categories.includes(state.category);
    if (!catMatch) return false;
    if (!state.query) return true;
    const hay = `${p.title} ${p.authors} ${p.venue} ${p.summary} ${p.categories.join(" ")}`.toLowerCase();
    return hay.includes(state.query.toLowerCase());
  });
}

function renderFeed() {
  const feed = document.getElementById("articleFeed");
  const label = document.getElementById("activeFilterLabel");
  const showMoreBtn = document.getElementById("showMoreBtn");

  const filtered = getFilteredPublications();
  const limit = state.showAll || state.category !== "all" || state.query ? filtered.length : 6;
  const visible = filtered.slice(0, limit);

  label.textContent = filtered.length === PUBLICATIONS.length
    ? `Showing ${visible.length} of ${filtered.length} papers`
    : `${filtered.length} matching paper${filtered.length === 1 ? "" : "s"}`;

  if (visible.length === 0) {
    feed.innerHTML = `<p style="color: var(--color-gray-700);">No publications matched that filter. Try clearing the search or picking another category.</p>`;
    showMoreBtn.hidden = true;
    return;
  }

  feed.innerHTML = visible.map((p, idx) => {
    const titleHtml = p.url
      ? `<a href="${p.url}" target="_blank" rel="noopener">${p.title}</a>`
      : `<a href="#contact">${p.title}</a>`;
    const primaryLink = p.url
      ? `<a class="read-more-link" href="${p.url}" target="_blank" rel="noopener">Read paper (DOI) <span class="arrow">→</span></a>`
      : `<a class="read-more-link" href="#contact">Request manuscript <span class="arrow">→</span></a>`;

    return `
      <article class="article-entry">
        <div class="article-meta-line">
          <span class="venue-tag ${p.status}">${p.venue}</span>
          <span>·</span>
          <span>${p.firstAuthor ? "First Author" : "Co-Author"}</span>
        </div>
        <h3 class="article-title">${titleHtml}</h3>
        <p class="article-excerpt">${p.summary}</p>
        <div class="article-footer">
          ${primaryLink}
          <button type="button" class="bib-btn" data-copy-bib="${idx}">Copy BibTeX</button>
        </div>
      </article>
    `;
  }).join("");

  showMoreBtn.hidden = visible.length >= filtered.length;

  feed.querySelectorAll("[data-copy-bib]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = visible[Number(btn.dataset.copyBib)];
      playPop(680, 0.04);
      navigator.clipboard?.writeText(item.bibtex).then(
        () => showToast("BibTeX copied to clipboard!"),
        () => showToast("Could not copy automatically.")
      );
    });
  });
}

function initHeaderAndTheme() {
  const header = document.getElementById("siteHeader");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 30);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const saved = localStorage.getItem("wmt-color-mode");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const mode = saved || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-color-mode", mode);

  const themeBtn = document.getElementById("themeToggle");
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-color-mode") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-color-mode", next);
    localStorage.setItem("wmt-color-mode", next);
    themeBtn.title = next === "dark" ? "Activate light mode" : "Activate dark mode";
    playPop(next === "dark" ? 420 : 640, 0.055);
  });

  const soundBtn = document.getElementById("soundToggle");
  soundBtn.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    soundBtn.setAttribute("aria-pressed", String(state.soundEnabled));
    if (state.soundEnabled) playPop(700, 0.05);
    showToast(state.soundEnabled ? "UI sounds enabled" : "UI sounds muted");
  });

  const menuBtn = document.getElementById("menuToggle");
  const nav = document.getElementById("primaryNav");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function initSearchAndCategories() {
  const pills = document.querySelectorAll(".cat-pill");
  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state.category = pill.dataset.cat;
      playPop(580, 0.04);
      renderFeed();
    });
  });

  document.getElementById("showMoreBtn").addEventListener("click", () => {
    state.showAll = true;
    playPop(620, 0.05);
    renderFeed();
  });

  const searchToggle = document.getElementById("searchToggle");
  const drawer = document.getElementById("searchDrawer");
  const input = document.getElementById("searchInput");
  const clearBtn = document.getElementById("searchClear");

  const toggleDrawer = (forceOpen) => {
    const willOpen = typeof forceOpen === "boolean" ? forceOpen : drawer.hidden;
    drawer.hidden = !willOpen;
    if (willOpen) {
      input.focus();
      playPop(600, 0.04);
    }
  };

  searchToggle.addEventListener("click", () => toggleDrawer());
  input.addEventListener("input", () => {
    state.query = input.value.trim();
    renderFeed();
  });
  clearBtn.addEventListener("click", () => {
    input.value = "";
    state.query = "";
    renderFeed();
    drawer.hidden = true;
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
      e.preventDefault();
      toggleDrawer(true);
    } else if (e.key === "Escape" && !drawer.hidden) {
      toggleDrawer(false);
    }
  });
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      name: document.getElementById("senderName").value.trim(),
      email: document.getElementById("senderEmail").value.trim(),
      topic: document.getElementById("senderTopic").value,
      message: document.getElementById("senderMessage").value.trim()
    };

    playPop(660, 0.05);

    if (SUPABASE_CONFIG.url && SUPABASE_CONFIG.anonKey) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
      try {
        const res = await fetch(`${SUPABASE_CONFIG.url}/rest/v1/${SUPABASE_CONFIG.table}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: SUPABASE_CONFIG.anonKey,
            Authorization: `Bearer ${SUPABASE_CONFIG.anonKey}`,
            Prefer: "return=minimal"
          },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        statusEl.textContent = "Thanks — your message has been saved!";
        form.reset();
        showToast("Message sent via Supabase");
      } catch {
        statusEl.textContent = "Opening your email client instead.";
        openMailto(payload);
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message →";
      }
    } else {
      openMailto(payload);
      statusEl.textContent = "Email draft opened for hanielcj1234@gmail.com.";
      showToast("Email draft opened");
    }
  });
}

function openMailto({ name, email, topic, message }) {
  const subject = encodeURIComponent(`[Portfolio · ${topic}] Message from ${name}`);
  const body = encodeURIComponent(`From: ${name} (${email})\nTopic: ${topic}\n\n${message}`);
  window.location.href = `mailto:hanielcj1234@gmail.com?subject=${subject}&body=${body}`;
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  initHeaderAndTheme();
  initSearchAndCategories();
  renderFeed();
  initContactForm();
});
