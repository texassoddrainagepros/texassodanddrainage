# Texas Sod & Drainage Pros — Static Website

A plain HTML/CSS/JS site (no build step, no frameworks) for Texas Sod & Drainage Pros in DeSoto, TX.
Main website: https://texassodanddrainage.com/

## Structure

```
index.html                  Home
services/index.html         Services hub
services/<service>/         9 service pages
blog/index.html             Blog index
blog/<post>/                5 blog posts
contact/index.html          Contact + estimate form
404.html                    Not-found page
assets/css/style.css        All styles
assets/js/main.js           Menu, estimator, form handling
.nojekyll                   Tells GitHub Pages to serve files as-is
```

All internal links are relative, so the site works on a custom domain or at a
`username.github.io/repo-name/` project URL.

## Publish on GitHub Pages

1. Upload everything in this folder (including `.nojekyll`) to the root of the repo.
2. Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Optional: add a custom domain in the same screen.

## Contact form

GitHub Pages can't process forms. By default the form opens the visitor's email app with the
request pre-filled to info@texassodanddrainage.com.

To receive submissions directly, create a free form endpoint (for example Formspree) and add it
to the form tag in `contact/index.html`:

```html
<form id="quote-form" data-endpoint="https://formspree.io/f/YOUR_ID" ...>
```

## Previewing locally

Links point to folders (`services/yard-grading/`), which a web server resolves to `index.html`.
To preview locally, run `python -m http.server` in this folder and open http://localhost:8000.
