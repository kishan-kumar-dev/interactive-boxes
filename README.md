
```markdown
# Interactive Boxes — BOGO Offer (Front End Task)

A small front-end project that recreates a BOGO-style offer card (3 selectable options) built with **plain HTML, CSS, and vanilla JavaScript**.  
This repository is created to match a Figma design screenshot provided by the reviewer.

---

## Project structure

```

interactive-boxes/
├─ index.html         # Main page
├─ styles.css         # Styling (pixel-faithful to the provided Figma screenshot)
├─ script.js          # Interactivity (select card, update total, expand details)
└─ README.md          # This file

````

---

## Features

- 3 selectable cards (1 Unit / 2 Unit / 3 Unit)
- Middle card marked **MOST POPULAR** and expands to show variant rows
- Click anywhere on a card to select it (not just the radio)
- Custom-styled radio visuals and discount pill
- “Free Delivery” left and “Total” right on the same footer line
- Responsive for small screens
- No libraries—pure HTML, CSS, JS (required by the task)

---

## How to run locally

No build tools are required. You can run directly from the filesystem.

1. Open the project folder:
   - `C:\Users\01\interactive-boxes\`

2. Open `index.html` in your browser:
   - Double-click `index.html` or open it from your code editor (e.g., VS Code → right click → Open with Live Server extension if you use it).

3. Test interactions:
   - Click cards to select them.
   - Select dropdowns in the expanded middle card.
   - The **Total** value updates according to the selected card.

---

## Publish to GitHub Pages (quick steps)

If you want to host this live (recommended for submission):

1. Create a new repository on GitHub (e.g. `interactive-boxes`).

2. From your project folder (Windows PowerShell / CMD / Git Bash):

```bash
cd C:\Users\01\interactive-boxes
git init
git add .
git commit -m "Initial: Interactive Boxes — BOGO Offer"
git branch -M main
git remote add origin https://github.com/<yourusername>/interactive-boxes.git
git push -u origin main
````

3. Enable GitHub Pages:

   * Go to the repo on GitHub → Settings → Pages (or Code & automation → Pages).
   * Choose **main** branch and folder **/(root)** → Save.
   * After a few moments your site will be available at `https://<yourusername>.github.io/interactive-boxes/`.

---

## Notes on Figma parity & checklist

The code aims for **95–98% fidelity** to the screenshot you provided. If your reviewer requests further tweaks, check these common tweak points and update the CSS:

* Exact hex colors
* Specific font weights / sizes (Inter font is included via Google Fonts)
* Precise padding/margins and badge offset
* Shadow blur and spread values
* Small responsive adjustments

Quick checklist before submission:

* [ ] Visual layout matches the screenshot (spacing, badge, colors)
* [ ] Interactions work (card select, expanded section, total updates)
* [ ] Repo contains only required files
* [ ] Live GitHub Pages link is accessible

---

## Customization / Troubleshooting

* If fonts look different, ensure you have internet access so Google Fonts can load.
* If `index.html` appears different than Figma, open browser devtools (F12) → inspect computed styles and compare spacing or color hex values.
* To adjust a color, modify the `--accent` or other CSS variables at the top of `styles.css`.

---

## License

This project is provided for demonstration and submission purposes.

```
MIT License
```