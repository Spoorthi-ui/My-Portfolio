# Spoorthi M: portfolio website

Plain HTML, CSS and JavaScript. No build step, server or internet connection is needed
(only the GitHub and LinkedIn links need internet).

## Run it
1. Extract `spoorthi_portfolio.zip`.
2. Double-click `index.html`.

Optional local server: `python -m http.server` in this folder, then open http://localhost:8000.

## Structure
```
spoorthi_portfolio/
├── index.html            All page content
├── css/style.css         Theme colors, layout, responsive rules
├── js/script.js          Theme, menu, scroll highlight, fade-in, copy, download
├── js/console.js         "Ask me like an API" answers
├── js/look.js            Turns her head and eyes towards the cursor
├── js/resume-data.js     Embedded copy of the resume (see below)
└── assets/
    ├── images/profile.jpg
    ├── icons/favicon.svg  (other icons are inline in index.html so they follow the theme)
    ├── fonts/             Syne, Figtree (SIL Open Font License)
    └── resume/SPOORTHI_M.pdf
```

## Customize
- **Text, projects, skills:** edit `index.html`. Copy an `<article class="project">` block to add a project.
- **Keep in sync:** the API section reads from `DATA` in `js/console.js`, so update it too. Skill highlighting uses each project's `data-uses`.
- **Colors:** edit the variables under "Theme tokens" in `css/style.css` (one block for dark, one for light).
- **Photo:** replace `assets/images/profile.jpg` (4:5 portrait, about 720 × 900 px).
- **Live demo link:** next to a project's "View code" button add
  `<a class="btn btn--ghost btn--small" href="YOUR_URL" target="_blank" rel="noopener noreferrer">Live demo</a>`
- **Resume:** replace `assets/resume/SPOORTHI_M.pdf` (same name), then regenerate the embedded copy,
  which is what gets downloaded when the page is opened from disk. Run in this folder:
  ```
  python -c "import base64;d=base64.b64encode(open('assets/resume/SPOORTHI_M.pdf','rb').read()).decode();open('js/resume-data.js','w').write('window.RESUME_BASE64 = \"'+d+'\";\n')"
  ```

## Publish online (optional)
Upload the folder's contents to GitHub Pages or any static host. Your phone number, email,
photo and resume will then be public, so remove anything you would rather not share.
