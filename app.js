/**
 * Wallelgn Melese Tema — Portfolio Interactivity & Supabase Contact Integration
 * 100% open-source, zero build tools required.
 */

// Optional: Configure your free Supabase project URL & public anon key below
// to store contact form inquiries directly in your Supabase Postgres table
// (see supabase-schema.sql). If left blank, the form gracefully opens mailto.
const SUPABASE_CONFIG = {
  url: "", // e.g. "https://jzueersxcuzfcuhvgntv.supabase.co"
  anonKey: "", // Public anon key from Supabase Settings -> API
  table: "contact_messages"
};

const PUBLICATIONS = [
  {
    status: "published",
    firstAuthor: true,
    year: 2026,
    title: "A machine learning model for early season wildfire risk in Ghana's Guinea savannah assessing discrimination, operational prevalence, spatial transferability, and CMIP6 climate scenarios",
    authors: "Tema, W. M., Bradshaw, S., Arya, E., Nuakoh, B. W., Awuah-Mensah, Y. K., Tan, W. H., Fouedjio, F., and Afrifa-Yamoah, E.",
    venue: "Scientific Reports, 20 October 2026",
    doi: "10.1038/s41598-026-73176-5",
    url: "https://doi.org/10.1038/s41598-026-73176-5",
    bibtex: `@article{tema2026wildfire,\n  author = {Tema, Wallelgn Melese and Bradshaw, Stephen and Arya, Emet and Nuakoh, Bright Wiredu and Awuah-Mensah, Yaw Kwaafo and Tan, Wei Hong and Fouedjio, Francky and Afrifa-Yamoah, Ebenezer},\n  title = {A machine learning model for early season wildfire risk in Ghana's Guinea savannah assessing discrimination, operational prevalence, spatial transferability, and CMIP6 climate scenarios},\n  journal = {Scientific Reports},\n  year = {2026},\n  doi = {10.1038/s41598-026-73176-5}\n}`
  },
  {
    status: "published",
    firstAuthor: true,
    year: 2026,
    title: "Assessment of carbon footprint in higher education: a case study of Addis Ababa Science and Technology University",
    authors: "Tema, W. M., et al.",
    venue: "Journal of Nature-Based Solutions and Innovations, 2(1), 2026",
    doi: "10.65555/qkftyb78",
    url: "https://doi.org/10.65555/qkftyb78",
    bibtex: `@article{tema2026carbon,\n  author = {Tema, Wallelgn Melese and others},\n  title = {Assessment of carbon footprint in higher education: a case study of Addis Ababa Science and Technology University},\n  journal = {Journal of Nature-Based Solutions and Innovations},\n  volume = {2},\n  number = {1},\n  year = {2026},\n  doi = {10.65555/qkftyb78}\n}`
  },
  {
    status: "published",
    firstAuthor: false,
    year: 2026,
    title: "Disaggregating cooking transitions: urban and rural energy demand and emissions pathways in Ghana",
    authors: "Musah, M., Kiley, F., Plazas-Niño, F., Savanur, S. G., and Tema, W. M.",
    venue: "Cambridge University Press, 2026",
    doi: "",
    url: "",
    bibtex: `@article{musah2026cooking,\n  author = {Musah, M. and Kiley, F. and Plazas-Ni{\\~n}o, F. and Savanur, S. G. and Tema, Wallelgn Melese},\n  title = {Disaggregating cooking transitions: urban and rural energy demand and emissions pathways in Ghana},\n  publisher = {Cambridge University Press},\n  year = {2026}\n}`
  },
  {
    status: "preprint",
    firstAuthor: true,
    year: 2026,
    title: "Spatial Upscaling and Mechanistic TreeSHAP Attribution of Process-Based Maize and Sorghum Climate Risk Across the Omo–Gibe Basin, Ethiopia",
    authors: "Tema, W. M.",
    venue: "EarthArXiv Preprint, December 2026",
    doi: "10.31223/X5NJ97",
    url: "https://doi.org/10.31223/X5NJ97",
    bibtex: `@misc{tema2026treeshap,\n  author = {Tema, Wallelgn Melese},\n  title = {Spatial Upscaling and Mechanistic TreeSHAP Attribution of Process-Based Maize and Sorghum Climate Risk Across the Omo-Gibe Basin, Ethiopia},\n  publisher = {EarthArXiv},\n  year = {2026},\n  doi = {10.31223/X5NJ97}\n}`
  },
  {
    status: "preprint",
    firstAuthor: true,
    year: 2026,
    title: "Directional assessment of future extreme rainfall and drought hazards in Wadi Mekerra Basin (Western Algeria) using an empirical model and bias-corrected CMIP6 projections",
    authors: "Tema, W. M., Mahdi, A., Osman, M., and Balla, A.",
    venue: "Hydrology and Water Resources (Under Review, MS HWR-26090314)",
    doi: "",
    url: "",
    bibtex: `@unpublished{tema2026wadimekerra,\n  author = {Tema, Wallelgn Melese and Mahdi, A. and Osman, M. and Balla, A.},\n  title = {Directional assessment of future extreme rainfall and drought hazards in Wadi Mekerra Basin (Western Algeria) using an empirical model and bias-corrected CMIP6 projections},\n  note = {Under review, Hydrology and Water Resources (HWR-26090314)},\n  year = {2026}\n}`
  },
  {
    status: "preprint",
    firstAuthor: true,
    year: 2026,
    title: "Climate Change Impacts and Management Adaptation of Maize and Sorghum Across Agro-Ecological Zones in Ethiopia's Omo-Gibe Basin",
    authors: "Tema, W. M.",
    venue: "Scientific Reports (Under Review) · EarthArXiv Submission #16542",
    doi: "",
    url: "",
    bibtex: `@unpublished{tema2026apsim,\n  author = {Tema, Wallelgn Melese},\n  title = {Climate Change Impacts and Management Adaptation of Maize and Sorghum Across Agro-Ecological Zones in Ethiopia's Omo-Gibe Basin},\n  note = {Under review, Scientific Reports},\n  year = {2026}\n}`
  },
  {
    status: "preprint",
    firstAuthor: false,
    year: 2026,
    title: "Climate Change Impact Assessment: Rain-fed Smallholder Agriculture in the Omo-Gibe Basin, Ethiopia",
    authors: "Tema, W. M. et al.",
    venue: "Journal on Belt and Road: Pull and Push (Silk-Road Universities Network, Under Review)",
    doi: "",
    url: "",
    bibtex: `@unpublished{tema2026smallholder,\n  author = {Tema, Wallelgn Melese and others},\n  title = {Climate Change Impact Assessment: Rain-fed Smallholder Agriculture in the Omo-Gibe Basin, Ethiopia},\n  note = {Under review, Journal on Belt and Road: Pull and Push},\n  year = {2026}\n}`
  },
  {
    status: "preprint",
    firstAuthor: false,
    year: 2026,
    title: "Predictive Spatial Machine Learning in the Era of Big Data: A Critical Analysis of Methods, Technical Advances, and Research Frontiers for Geophysical Applications",
    authors: "Co-author (with Tema, W. M.)",
    venue: "Acta Geophysica (Under Review)",
    doi: "",
    url: "",
    bibtex: `@unpublished{tema2026spatialml,\n  author = {Tema, Wallelgn Melese and co-authors},\n  title = {Predictive Spatial Machine Learning in the Era of Big Data: A Critical Analysis of Methods, Technical Advances, and Research Frontiers for Geophysical Applications},\n  note = {Under review, Acta Geophysica},\n  year = {2026}\n}`
  },
  {
    status: "preprint",
    firstAuthor: false,
    year: 2026,
    title: "Reinforcement Learning for Spatial Decision Making: Methodological Gaps in GIScience and a Research Agenda",
    authors: "Co-author (with Tema, W. M.)",
    venue: "Transactions in GIS (Under Review, MS TGIS-26-01063)",
    doi: "",
    url: "",
    bibtex: `@unpublished{tema2026rlgis,\n  author = {Tema, Wallelgn Melese and co-authors},\n  title = {Reinforcement Learning for Spatial Decision Making: Methodological Gaps in GIScience and a Research Agenda},\n  note = {Under review, Transactions in GIS (TGIS-26-01063)},\n  year = {2026}\n}`
  },
  {
    status: "preprint",
    firstAuthor: false,
    year: 2026,
    title: "SC-PaCMAP: Data-Adaptive Spatial-Continuity Dimension Reduction for Spatial Data",
    authors: "Co-author (with Tema, W. M.)",
    venue: "Artificial Intelligence in Geosciences (Under Review)",
    doi: "",
    url: "",
    bibtex: `@unpublished{tema2026scpacmap,\n  author = {Tema, Wallelgn Melese and co-authors},\n  title = {SC-PaCMAP: Data-Adaptive Spatial-Continuity Dimension Reduction for Spatial Data},\n  note = {Under review, Artificial Intelligence in Geosciences},\n  year = {2026}\n}`
  }
];

function highlightAuthor(authorsText) {
  return authorsText.replace(/(Tema, W\. M\.)/g, "<strong>$1</strong>");
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function renderPublications(filter = "all") {
  const container = document.getElementById("pubList");
  const filtered = PUBLICATIONS.filter((p) => {
    if (filter === "published") return p.status === "published";
    if (filter === "preprint") return p.status === "preprint";
    if (filter === "first-author") return p.firstAuthor;
    return true;
  });

  container.innerHTML = filtered
    .map((p, idx) => {
      const statusLabel = p.status === "published" ? "Published" : "Preprint / Under Review";
      const roleLabel = p.firstAuthor ? "First Author" : "Co-Author";
      const doiBtn = p.doi
        ? `<a class="pub-btn" href="${p.url}" target="_blank" rel="noopener">DOI: ${p.doi} ↗</a>`
        : "";
      return `
        <article class="pub-card">
          <div class="pub-badges">
            <span class="pub-status ${p.status}">${statusLabel}</span>
            <span class="pub-role">· ${roleLabel} · ${p.year}</span>
          </div>
          <h3 class="pub-title">${p.title}</h3>
          <p class="pub-authors">${highlightAuthor(p.authors)}</p>
          <p class="pub-venue">${p.venue}</p>
          <div class="pub-actions">
            ${doiBtn}
            <button type="button" class="pub-btn" data-copy-bib="${idx}">Copy BibTeX</button>
          </div>
        </article>
      `;
    })
    .join("");

  container.querySelectorAll("[data-copy-bib]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = filtered[Number(btn.dataset.copyBib)];
      navigator.clipboard?.writeText(item.bibtex).then(
        () => showToast("BibTeX citation copied to clipboard"),
        () => showToast("Copy failed — select manually")
      );
    });
  });
}

// Theme toggle
function initTheme() {
  const saved = localStorage.getItem("wmt-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = saved || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);

  document.getElementById("themeToggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("wmt-theme", next);
  });
}

// Mobile nav
function initNav() {
  const btn = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    });
  });
}

// Filters
function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderPublications(btn.dataset.filter);
    });
  });
}

// Contact form (Supabase PostgREST or Mailto fallback)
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
        statusEl.textContent = "Thank you — your message has been saved and received.";
        form.reset();
        showToast("Message sent successfully");
      } catch (err) {
        statusEl.textContent = "Could not reach Supabase right now — opening email client instead.";
        openMailto(payload);
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
      }
    } else {
      openMailto(payload);
      statusEl.textContent = "Opened your email client addressed to hanielcj1234@gmail.com.";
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
  initTheme();
  initNav();
  initFilters();
  renderPublications("all");
  initContactForm();
});
