# Synapse — AI Academy

A professional, self-contained AI academy that teaches artificial intelligence from foundations to expert topics through structured lessons, animated narrated videos, interactive challenges, certifications, and progress tracking.

**Tagline:** Learn AI through practice.

## Highlights

- **160 worlds · 1600 lessons · 160 badges** across **AI, Cloud and Cybersecurity**
- 10 accent themes, light/dark mode, responsive layout
- Animated, narrated lesson videos with synchronized transcript and instant PDF summary download
- Interactive quizzes, matching, sorting, and prompt labs
- Certification paths including Claude Associate/Developer/Architect, AWS, GCP, Azure, NVIDIA, MLOps, Responsible AI, LLM Engineering, CV Engineering, and Agentic AI
- Free / Pro / Master plan tiers
- Supabase email/password authentication with cloud-saved progress
- No build tools or dependencies

## Run locally

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## Authentication

There are no demo accounts. Signup and login are handled by Supabase.

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL Editor.
3. Add your Project URL and anon key to `config.js`.
4. Enable Email auth in Supabase.

See `SUPABASE_SETUP.md` for the full guide.

## Deploy to GitHub Pages

The included workflow `.github/workflows/deploy.yml` publishes the site automatically on every push to `main`.

1. Push this repository to GitHub.
2. In the repo go to **Settings → Pages**.
3. Set **Build and deployment → Source** to **GitHub Actions**.
4. The site will be available at `https://USERNAME.github.io/REPO/`.

## Files

- `index.html` — page shell, auth gate, app UI, icon sprite
- `styles.css` — design system, themes, responsive layout
- `app.js` — app engine, auth, progression, video player, games, PDF export
- `curriculum.js` — 160 worlds, 1600 lessons, 44 certification paths, 160 badges across AI, Cloud and Security
- `config.js` — Supabase URL and anon key
- `logo.svg` — gold academy seal
- `supabase/schema.sql` — database schema and RLS policies
- `.github/workflows/deploy.yml` — GitHub Pages deployment workflow
- `SUPABASE_SETUP.md` — setup instructions
