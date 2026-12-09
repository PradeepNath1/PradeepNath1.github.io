# Pradeep Nath — Developer Portfolio

A responsive portfolio with a refined dark interface and green accent system.

## Features
- Responsive desktop and mobile layout
- Interactive Three.js engineering visualization (drag, zoom, and keyboard controls)
- Rotating role text and scroll reveal transitions
- Interactive simulated terminal with up/down command history
- Live public GitHub profile metrics and recent repository feed
- Illustrative project interface previews in `assets/`
- One-click downloadable PDF CV generated from the profile details
- Education and project milestone timeline
- No application framework/build step or package installation required; Three.js loads from a CDN
- Respects reduced-motion accessibility preferences

The project images are labeled illustrative previews, not screenshots captured from a deployed application.
The CV uses the information published on the portfolio and intentionally leaves out unprovided institutions and dates.

## Run locally on Ubuntu
Open this folder in VS Code and use the Live Server extension, or run:

```bash
python3 -m http.server 5500
```

Then visit http://localhost:5500.

## Customize
- Update the email and social links in `index.html`.
- Edit the `roles`, terminal commands and CV content in `script.js`.
- Replace illustrative project previews in `assets/` with real application screenshots when available.
- Change colors in the `:root` section at the top of `style.css`.
- Replace `assets/pradeep-nath.jpeg` to update the profile photo.

## Publish with GitHub Pages
Push `index.html`, `style.css`, and `script.js` to the `main` branch of `PradeepNath1.github.io`. In repository Settings → Pages, choose Deploy from a branch, select `main` and `/ (root)`.
