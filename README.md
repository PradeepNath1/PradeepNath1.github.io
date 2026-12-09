# Pradeep Nath — Developer Portfolio

A responsive, single-page portfolio with a refined dark interface and green accent system.

## Features
- Responsive desktop and mobile layout
- Animated Matrix-inspired canvas background
- Rotating role text and scroll reveal transitions
- Interactive simulated terminal (`help`, `about`, `skills`, `projects`, `contact`, `date`, `clear`)
- Public GitHub repository feed using the GitHub REST API
- No framework, build step, or package installation required
- Respects reduced-motion accessibility preferences

## Run locally on Ubuntu
Open this folder in VS Code and use the Live Server extension, or run:

```bash
python3 -m http.server 5500
```

Then visit http://localhost:5500.

## Customize
- Update the email and social links in `index.html`.
- Edit the `roles` and terminal command responses in `script.js`.
- Change colors in the `:root` section at the top of `style.css`.
- Replace the PN monogram with a real profile image if desired.

## Publish with GitHub Pages
Push `index.html`, `style.css`, and `script.js` to the `main` branch of `PradeepNath1.github.io`. In repository Settings → Pages, choose Deploy from a branch, select `main` and `/ (root)`.
