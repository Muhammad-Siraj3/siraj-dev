# Muhammad Siraj — profile site

One-page profile site for Muhammad Siraj, a freelance CMS and web developer in Karachi.
It is a static site: plain HTML, CSS and one small JavaScript file. No build step, no frameworks and no dependencies.

## Links

- GitHub: https://github.com/Muhammad-Siraj3/siraj-dev
- Live on Vercel: https://sirajdev.vercel.app
- Live on Freebuff Sites: https://muhammad-siraj-profile-4g6kbv.freebuff.site/

## Files

- `index.html` — all page content and structure.
- `styles.css` — all styling. Mobile first.
- `script.js` — smooth scroll, nav highlight and the contact form. Optional; the page still works with JavaScript off.
- `README.md` — this file.

These three files are the whole site. Vercel serves them from the root of the site.

## Run it locally

Open `index.html` in a browser, or start a small server:

```sh
python3 -m http.server 3000
```

Then go to http://localhost:3000.

## Make a change and redeploy

1. Edit `index.html`, `styles.css` or `script.js`.
2. Check the page in a browser at a narrow width (about 390 px) and a wide width (about 1440 px).
3. Commit and push to the `main` branch:

```sh
git add -A
git commit -m "Describe the change"
git push
```

A push to `main` does **not** deploy by itself yet. The Vercel project `siraj-dev` is not linked
to this GitHub repo, so the live site and this repo can drift apart.
To put a change live now, upload `index.html`, `styles.css` and `script.js` to the Vercel project
and deploy them to production. The address stays the same.
When the repo is linked in Vercel, a push to `main` will start a production deploy by itself.

To publish the same change on the Freebuff Sites copy, copy the three files into `_site/` and
deploy `manifest.json` again. Those deploy files stay on the local machine and are not in this repo.

## Deploy settings on Vercel

- Framework preset: none (other).
- Build command: none.
- Output directory: the site root.
- Production URL: https://sirajdev.vercel.app
- Production branch: `main` (only after the repo is linked).

## Content rules

- The five projects in "Selected work" are samples. Keep the "Sample project" label on each one.
- Do not add client names, logos, testimonials, figures or live links unless the client agrees.
- Never link or copy the old portfolio site.
- Keep the contact form honest: it opens the visitor's own mail app, it does not send mail from a server.
