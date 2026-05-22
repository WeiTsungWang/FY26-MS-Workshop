# Copilot instructions — FY26-MS-Workshop

Quick orientation
- Purpose: Small, static personal CV site (HTML/CSS/vanilla JS) intended for Azure Static Web Apps deployment.
- Main files:
  - `index.html` — content structure and TODOs (profile, experience, projects, theme button `#theme-toggle`).
  - `css/style.css` — central styling and CSS variables; dark mode is expected to be implemented here.
  - `js/main.js` — where interactive features are implemented; contains TODO lists for each feature.
  - `AZURE_DEPLOYMENT.md` — deployment instructions to Azure Static Web Apps (follow it for production changes).

What to do first (high-value tasks)
- Implement the TODOs already present in `js/main.js` and comments in `index.html`. Priorities:
  1. Dark mode toggle: add/remove `dark-mode` class on `<body>`, persist with `localStorage`, and update button text (`🌙`/`☀️`).
  2. Smooth scrolling for internal anchors using `element.scrollIntoView({ behavior: 'smooth' })`.
  3. Section reveal animations via `IntersectionObserver` (add a `.visible` or similar class to sections).
  4. Click-to-copy for email using `navigator.clipboard.writeText()` and show a temporary notification.
  5. Notification utility: small, fixed-position element that fades out after a timeout.
  6. Hover effects on `.skill-tag` elements (use `mouseenter`/`mouseleave` or CSS-only solutions).

Project-specific conventions and patterns
- Keep to vanilla JavaScript (no frameworks). Use small, focused functions in `js/main.js` rather than large classes.
- Prefer event delegation for lists (e.g., `.skills-grid`) when wiring multiple similar elements.
- Theme is toggled by adding `dark-mode` to the `body` and defining alternate variables in `css/style.css` (add variables into `:root` for light and `body.dark-mode` for dark).
- Small, accessible UI: update `aria-pressed` on toggle buttons and provide visible focus styles.
- Edit `index.html` directly for static text updates (personal info, experience, projects) — content is the single source of truth.

Concrete examples (copyable)
- Dark mode toggle (concept):

```js
const btn = document.getElementById('theme-toggle');
btn.addEventListener('click', () => {
  const dark = document.body.classList.toggle('dark-mode');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
  btn.textContent = dark ? '☀️ Light Mode' : '🌙 Dark Mode';
});
// on load
if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark-mode');
```

- IntersectionObserver skeleton:

```js
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => e.target.classList.toggle('visible', e.isIntersecting));
});
document.querySelectorAll('.section').forEach(s => obs.observe(s));
```

- Copy-to-clipboard + notification:

```js
navigator.clipboard.writeText('your.email@example.com')
  .then(() => showNotification('Email copied'))
  .catch(() => showNotification('Copy failed'));
```

Testing & local development
- No build step: run a static file server and test in browser.
  - Python: `python -m http.server 8080`
  - Node: `npx http-server -p 8080`
- Manually verify: theme persistence, scroll behavior, IntersectionObserver animation, clipboard copy, and responsiveness.
- Use browser devtools to simulate mobile widths and check accessibility (contrast, focus states).

Deployment & CI
- Follow `AZURE_DEPLOYMENT.md` to connect the repo to Azure Static Web Apps. Azure will handle builds and publish the static site on push to your chosen branch.

Helpful notes for an AI agent
- Use existing TODO comments in `index.html` and `js/main.js` as precise tasks; keep changes small and focused per PR.
- Prefer minimal, readable JS — the project is educational and intended as a learning example.
- When changing styles, add CSS variables in `:root` and override under `body.dark-mode` to keep the pattern consistent.
- Avoid adding heavy tooling or frameworks unless asked; document any new dependency in the README and justify why it was added.

If anything above is unclear or you'd like examples expanded (e.g., a full `showNotification` implementation), tell me which area to expand and I will iterate. ✅
