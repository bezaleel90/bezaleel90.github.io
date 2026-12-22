# Wallelgn Melese Tema — Academic & Climate-AI Portfolio

Open-source, zero-dependency portfolio website built with semantic HTML5, modern CSS3 (light/dark themes), and vanilla JavaScript. Designed for free hosting on **GitHub Pages** with optional **Supabase** backend for the contact form.

## Structure
- `index.html` — Full academic & research portfolio (Hero, Research Agenda & MSc Thesis, Publications, Projects, Experience, Education, Awards, Skills, Languages, Referees, Contact)
- `styles.css` — Responsive editorial scientific layout with light/dark mode
- `app.js` — Filterable publications (Published / Preprints & Under Review / First Author), one-click BibTeX copy, theme toggle, and Supabase PostgREST contact form
- `assets/img/profile.jpg` — Portrait photograph
- `assets/docs/` — Downloadable Academic CV and Europass CV PDFs
- `supabase-schema.sql` — Row-Level Security (RLS) schema for storing contact messages in Supabase

## Local Preview
```bash
python -m http.server 8080
```
Open `http://localhost:8080`.

## Free Deployment on GitHub Pages
1. Push this repository to `https://github.com/bezaleel90/bezaleel90.github.io` (or any repo such as `wallelgn-portfolio`).
2. In GitHub → **Settings → Pages**, set Source to **Deploy from a branch** (`main`, `/ (root)`).
3. Your live site will be available at `https://bezaleel90.github.io/`.

## Optional Supabase Contact Form
1. Run `supabase-schema.sql` in your Supabase SQL Editor.
2. Paste your Supabase Project URL and public `anon` key into `SUPABASE_CONFIG` at the top of `app.js`.
